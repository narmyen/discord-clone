'use client'

import { useEffect, useState } from 'react';
import CreateSeverModal from '@/components/modals/create-server-modal'
import InviteModal from '@/components/modals/invite-modal';
import EditServerModal from '@/components/modals/edit-server-modal';
import MembersModal from '@/components/modals/members-modal';
import CreateChannelModal from '@/components/modals/create-channel-modal';

const ModalProvider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <div>
      <CreateSeverModal />
      <InviteModal />
      <EditServerModal />
      <MembersModal />
      <CreateChannelModal/>
    </div>
  )
}

export default ModalProvider