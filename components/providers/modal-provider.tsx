'use client'

import { useEffect, useState } from 'react';
import CreateSeverModal from '../modals/create-server-modal'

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
    </div>
  )
}

export default ModalProvider