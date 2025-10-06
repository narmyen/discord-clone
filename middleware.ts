import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const isPublicRoute = createRouteMatcher(["/api/uploadthing"]);

export default clerkMiddleware(async (auth, req) => {
  const session = await auth();

  if (!isPublicRoute(req) && !session.userId) {
    return redirect("/sign-in");
  }
  return;
});

export const config = {
  matcher: ["/((?!_next|.*\\..*|favicon.ico).*)"],
};
