import NextAuth from "next-auth"
import FacebookProvider from "next-auth/providers/facebook"

const handler = NextAuth({
    providers: [
        FacebookProvider({
            clientId: process.env.META_APP_ID as string,
            clientSecret: process.env.META_APP_SECRET as string,
            authorization: {
                params: {
                    scope: "pages_show_list,pages_manage_metadata,instagram_basic,instagram_manage_messages"
                }
            }
        })
    ]
})

export { handler as GET, handler as POST }
