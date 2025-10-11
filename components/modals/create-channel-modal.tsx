'use client'

import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { CannelType } from '@/lib/generated/prisma'
import qs from 'query-string'

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components//ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components//ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components//ui/button'
import { useParams, useRouter } from 'next/navigation'
import { useModal } from '@/hooks/use-modal-store'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectLabel,
  SelectValue
} from "@/components/ui/select"


const formSchema = z.object({
  name: z.string().min(1, {
    message: "Channel name is required"
  }).refine(
    name => name !== "general",
    {
      message: "Channel name cannot be 'general'"
    }
  ),
  type: z.nativeEnum(CannelType)
})

const CreateChannelModal = () => {
  const { isOpen, onClose, type, data } = useModal();
  const { channelType } = data;
  const router = useRouter();
  const params = useParams();

  const isModalOpen = isOpen && type === "createChannel";

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      type: CannelType.TEXT
    }
  });

  useEffect(()=>{
    if(channelType){
      form.setValue("type", channelType)
    } else {
      form.setValue("type", CannelType.TEXT)
    }
  },[channelType, form])

  const loading = form.formState.isSubmitting;

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const url = qs.stringifyUrl({
        url: `/api/channels`,
        query: {
          serverId: params?.serverId
        }
      })

      await axios.post(url, data)
      
      form.reset()
      router.refresh()
      onClose()
    } catch (error) {
      console.log(error)
    }
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent className='bg-white text-black p-4'>
        <DialogHeader className=''>
          <DialogTitle className='text-2xl text-center font-bold'>
            Create Channel
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-12'>
            <div className='space-y-2'>

              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='uppercase text-xs font-bold text-zinc-500 dark:text-secondary/70'>Channel Name</FormLabel>
                    <FormControl>
                      <Input
                        disabled={loading}
                        className='!bg-zinc-300/50 border-0 focus-visible:ring-0 text-black focus-visible:ring-offset-0'
                        placeholder='Enter channel name'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='uppercase text-xs font-bold text-zinc-500 dark:text-secondary/70'>Channel Type</FormLabel>
                    <Select
                      disabled={loading}
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                      
                        <SelectTrigger
                          className='w-full !bg-zinc-300/50 border-0 focus:ring-0 ring-offset-0 focus:ring-offset-0 capitalize outline-none text-black'
                        >
                        <SelectValue placeholder="Select a channel type"/>
                        
                        </SelectTrigger>
                      </FormControl>

                      <SelectContent>
                        {
                          Object.values(CannelType).map(type => (
                            <SelectItem key={type} value={type} className='capitalize'>
                              {type.toLowerCase()}
                            </SelectItem>
                          ))
                        }

                      </SelectContent>

                    </Select>
                    <FormMessage/>
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className='bg-gray-100'>
              <Button className='w-full' disabled={loading} variant={'primary'}>
                Create
              </Button>
            </DialogFooter>

          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateChannelModal