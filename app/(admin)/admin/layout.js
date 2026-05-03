import { getAdmin } from '@/actions/admin';
import Header from '@/components/header';
import { notFound } from 'next/navigation';
import React from 'react'
import Sidebar from './_components/sidebar';

const AdminLayout = async ({ children }) => {

    const admin = await getAdmin();

    if(!admin.authorized){
        return notFound();
    }

  return (
    <div>
        <Header isAdminPage={true}/>
        <div className="flex h-full w-56 flex-col top-20 fixed inset-y-0 z-50">
            <Sidebar />
        </div>
        <main className="md:pl-56 pt-[80px] h-full">{children}</main>
    </div>
  )
}

export default AdminLayout

// This is the layout for the admin dashboard, we will check if the user is authorized to access the admin dashboard, if not we will return a 404 page.

