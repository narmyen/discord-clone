import { useEffect, useState } from "react";

type ChatScrollProps = {
  chatRef: React.RefObject<HTMLDivElement>,
  bottomRef: React.RefObject<HTMLDivElement>,
  showLoadMore: boolean,
  loadMore: () => void;
  count: number;
}

export const useChatScroll = ({
  chatRef,
  bottomRef,
  showLoadMore,
  loadMore,
  count
}: ChatScrollProps) => {
  const [hasInitial, setHasInitial] = useState(false); 

  useEffect(()=>{
    const topDiv = chatRef?.current;

    const handleScroll = () => {
      const scrollTop  = topDiv?.scrollTop;

      if(scrollTop === 0 && showLoadMore) {
        loadMore()
      }
    }

    topDiv?.addEventListener("scroll", handleScroll);

    return () => {
      topDiv?.removeEventListener("scroll", handleScroll)
    }
  },[showLoadMore, loadMore, chatRef])

  useEffect(()=>{
    const bottomDiv = bottomRef?.current;
    const topDiv  = chatRef.current;

    const shouldAutoScroll = () => {
      if(!hasInitial && bottomDiv) {
        setHasInitial(true);
        return true
      }

      if(!topDiv) {
        return false
      }

      const distanceFromBottom = topDiv.scrollHeight - topDiv.scrollTop - topDiv.clientHeight;
      return distanceFromBottom <= 100;
    }

    if(shouldAutoScroll()) {
      setTimeout(()=>{
        bottomRef.current.scrollIntoView({
          behavior: "smooth"
        })
      })
    }

  },[bottomRef, chatRef, count, hasInitial ])
}