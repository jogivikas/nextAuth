import CredentialsProvider from "next-auth/providers/credentials";
import NextAuth from "next-auth/next";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const username = credentials?.username;
        const password = credentials?.password;

        const user = {
          id: "1",
          name: "VIKAS",
          username: "vikas",
          password: "vikas",
        };

        if (user.username === username && user.password === password) {
          return user;
        } else {
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin", // optional: custom sign-in page
  },
  secret: process.env.NEXTAUTH_SECRET, // required for JWT/session
});

export { handler as GET, handler as POST };
