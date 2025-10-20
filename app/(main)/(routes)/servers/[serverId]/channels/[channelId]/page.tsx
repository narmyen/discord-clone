import ChatHeader from "@/components/chat/chat-header";
import ChatInput from "@/components/chat/chat-input";
import ChatMessage from "@/components/chat/chat-message";
import MediaRoom from "@/components/media-room";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { CannelType } from "@/lib/generated/prisma";
import { redirect } from "next/navigation";

interface ChannelPageProps {
  params: Promise<{
    serverId: string;
    channelId: string;
  }>
}


const ChannelPage = async ({
  params
}: ChannelPageProps) => {
  const profile = await currentProfile();

  if (!profile) {
    redirect('/sign-in')
  }

  const channel = await db.cannel.findUnique({
    where: {
      id: (await params).channelId
    }
  })

  const member = await db.member.findFirst({
    where: {
      serverId: (await params).serverId,
      profileId: profile.id
    }
  })


  if (!channel || !member) {
    redirect('/');
  }


  return (
    <div
      className="bg-white dark:bg-[#313338] flex flex-col h-full"
    >
      <ChatHeader
        name={channel.name}
        serverId={channel.serverId}
        type="channel"
      />

      {channel.type === CannelType.TEXT && (
        <>
          <ChatMessage
            member={member}
            name={channel.name}
            chatId={channel.id}
            type="channel"
            apiUrl="/api/messages"
            socketUrl="/api/socket/messages"
            socketQuery={{
              channelId: channel.id,
              serverId: channel.serverId
            }}
            paramKey="channelId"
            paramValue={channel.id}
          />

          <ChatInput
            name={channel.name}
            type="channel"
            apiUrl="/api/socket/messages"
            query={{
              channelId: channel.id,
              serverId: channel.serverId
            }}
          />
        </>
      )}


      {channel.type === CannelType.AUDIO && (
        <MediaRoom
          chatId={channel.id}
          video={false}
          audio={true}
        />
      )}

      {channel.type === CannelType.VIDEO && (
        <MediaRoom
          chatId={channel.id}
          video={true}
          audio={false}
        />
      )}

    </div>
  )

}
export default ChannelPage