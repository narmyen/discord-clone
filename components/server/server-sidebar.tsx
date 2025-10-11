import { currentProfile } from '@/lib/current-profile';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import React from 'react'
import { CannelType, MemberRole } from '@/lib/generated/prisma';
import ServerHeader from './server-header';
import { ScrollArea } from '../ui/scroll-area';
import ServerSearch from './server-search';
import { Hash, Mic, ShieldAlert, ShieldCheck, Video } from 'lucide-react';
import { Separator } from '../ui/separator';
import ServerSection from './server-section';
import ServerChannel from './server-channel';
import ServerMember from './server-member';

interface ServerSidebarProps {
  serverId: string
}

const iconMap = {
  [CannelType.TEXT]: <Hash className='mr-2 h-4 w-4' />,
  [CannelType.AUDIO]: <Mic className='mr-2 h-4 w-4' />,
  [CannelType.VIDEO]: <Video className='mr-2 h-4 w-4' />,
}

const roleIconMap = {
  [MemberRole.GUEST]: null,
  [MemberRole.MODERATOR]: <ShieldCheck className='h-4 w-4 mr-2 text-indigo-500' />,
  [MemberRole.ADMIN]: <ShieldAlert className='h-4 w-4 mr-2 text-rose-500' />
}

const ServerSidebar = async ({ serverId }: ServerSidebarProps) => {
  const profile = await currentProfile();

  if (!profile) return redirect('/');

  const server = await db.server.findUnique({
    where: {
      id: serverId,
    },
    include: {
      channels: {
        orderBy: {
          createdAt: 'asc'
        }
      },
      members: {
        include: {
          profile: true
        },
        orderBy: {
          role: 'asc'
        }
      }
    },
  })

  const textChannel = server?.channels.filter(channel => channel.type === CannelType.TEXT)
  const audioChannel = server?.channels.filter(channel => channel.type === CannelType.AUDIO)
  const videoChannel = server?.channels.filter(channel => channel.type === CannelType.VIDEO)

  const members = server?.members.filter(member => member.profileId !== profile.id)

  if (!server) return redirect("/")

  const role = server.members.find(member => member.profileId === profile.id)?.role

  return (
    <div className='flex flex-col h-full text-primary w-full dark:bg-[#2B2D31] bg-[#f2f3f5] '>
      <ServerHeader
        server={server}
        role={role}
      />
      <ScrollArea className='flex-1 px-3'>

        <div className='mt-2'>

          <ServerSearch data={[
            {
              label: "Text Channel",
              type: "channel",
              data: textChannel?.map(channel => ({
                id: channel.id,
                name: channel.name,
                icon: iconMap[channel.type]
              }))
            },
            {
              label: "Voice Channel",
              type: "channel",
              data: audioChannel?.map(channel => ({
                id: channel.id,
                name: channel.name,
                icon: iconMap[channel.type]
              }))
            },
            {
              label: "Video Channel",
              type: "channel",
              data: videoChannel?.map(channel => ({
                id: channel.id,
                name: channel.name,
                icon: iconMap[channel.type]
              }))
            },
            {
              label: "Members",
              type: "member",
              data: members?.map(member => ({
                id: member.id,
                name: member.profile.name,
                icon: roleIconMap[member.role]
              }))
            },
          ]} />

        </div>
        <Separator className='bg-zinc-200 dark:bg-zinc-700 rounded-md my-2' />
        {
          !!textChannel?.length && (
            <div className='mb-2'>
              <ServerSection
                sectionType='channel'
                channelType={CannelType.TEXT}
                role={role}
                label="Text Channels"
              />

              <div className='space-y-[2px]'>
                {
                  textChannel.map(channel => (
                    <ServerChannel
                      key={channel.id}
                      channel={channel}
                      server={server}
                      role={role}
                    />
                  ))
                }
              </div>

            </div>
          )
        }

        {
          !!audioChannel?.length && (
            <div className='mb-2'>
              <ServerSection
                sectionType='channel'
                channelType={CannelType.AUDIO}
                role={role}
                label="Voice Channels"
              />

              <div className='space-y-[2px]'>
                {
                  audioChannel.map(channel => (
                    <ServerChannel
                      key={channel.id}
                      channel={channel}
                      server={server}
                      role={role}
                    />
                  ))
                }
              </div>
            </div>
          )
        }

        {
          !!videoChannel?.length && (
            <div className='mb-2'>
              <ServerSection
                sectionType='channel'
                channelType={CannelType.VIDEO}
                role={role}
                label="Video Channels"
              />
              <div className='space-y-[2px]'>
                {
                  videoChannel.map(channel => (
                    <ServerChannel
                      key={channel.id}
                      channel={channel}
                      server={server}
                      role={role}
                    />
                  ))
                }
              </div>
            </div>
          )
        }

        {
          !!members?.length && (
            <div className='mb-2'>
              <ServerSection
                sectionType='member'
                role={role}
                label="Members"
                server={server}
              />

              <div className='space-y-[2px]'>
                {
                  members.map(member => (
                    <ServerMember 
                      key={member.id} 
                      member={member}
                      server={server}
                    />
                  ))
                }
              </div>

            </div>
          )
        }

      </ScrollArea>
    </div>
  )
}

export default ServerSidebar