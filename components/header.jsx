
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { ArrowLeft, CarFront, Heart, Layout } from "lucide-react";
import { checkUser } from "@/lib/checkUser";

// This is the header component, it will be used in the main layout and the admin layout, we will check if the user 
// is an admin or not and display the appropriate links in the header. overlaping the current header with this admin header now, i decided
// to do this because this will help us to keep this as a server component and 
// not make this as a client component because if we were to check over here if the url is u know admin or
// user facing page we would have to use hooks and that would make this a client component and we want to keep this as a server 
// component because we are checking the user role in the server and we want to render the appropriate links based on the user 
// role in the server itself, so we will pass a prop to this header component to check if it's an admin page or not and based 
// on that we will render the appropriate links in the header.
const Header = async({isAdminPage=false}) => {

  const user = await checkUser();

  const isAdmin = user?.role === "ADMIN"; //If the user has an admin role, we consider them an admin

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
      <nav className="mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={isAdminPage ? "/admin" : "/"} className="flex">
        <Image 
        src={"/logo.png"} 
        alt="Vehiql Logo"
        width={200}
        height={60}
        className="h-12 w-auto object-contain"
        />
        {isAdminPage &&(
          <span className="text-xs font-extralight">admin</span>
        )}
        </Link>


        <div className="flex items-center space-x-4">
          {isAdminPage ?(
            <Link href="/">
            <Button variant ="outline" className="flex items-center gap-2">
              <ArrowLeft size={18}/>
              <span >Back to App</span>
              </Button>
            </Link>

          ):
          (
            <SignedIn>
            <Link href="/saved-cars">
            <Button>
              <Heart size={18}/>
              <span className="hidden md:inline">Saved Cars</span>
              </Button>
            </Link>

            {!isAdmin ?(<Link href="/reservations">
            <Button variant ="outline">
              <CarFront size={18}/>
              <span className="hidden md:inline">My Reservations</span>
              </Button>
            </Link>
            ):(
            <Link href="/admin">
            <Button variant ="outline">
              <Layout size={18}/>
              <span className="hidden md:inline">Admin Portal</span>
              </Button>
            </Link>
            )}
          </SignedIn>
        )}

        <SignedOut>
          <SignInButton forceRedirectUrl="/" mode="modal">
            <Button variant="outline">Login</Button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton 
          appearance={{
            elements:{
              avatarBox:"w-10 h-10",
            },
          }}
          />
        </SignedIn>
        </div>
      </nav>
    </header>
  )
}

export default Header