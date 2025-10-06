'use client'

import { useEffect, useState } from 'react';
import CreateSeverModal from '@/components/modals/create-server-modal'
import InviteModal from '@/components/modals/invite-modal';

const ModalProvider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(()=> {
    setIsMounted(true)
  },[])

  if (!isMounted) {
    return null
  }

  return (
    <div>
      <CreateSeverModal />
      <InviteModal/>
    </div>
  )
}

export default ModalProvider