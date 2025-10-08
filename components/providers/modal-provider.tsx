'use client'

import { useEffect, useState } from 'react';
import CreateSeverModal from '@/components/modals/create-server-modal'
import InviteModal from '@/components/modals/invite-modal';
import EditServerModal from '../modals/edit-server-modal';
import MembersModal from '../modals/members-modal';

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
    </div>
  )
}

export default ModalProvider