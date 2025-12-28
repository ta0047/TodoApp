import React from 'react'
import { Link } from 'react-router-dom';
import { LogoutButton } from './LogoutButton';


export const Navbar = () => {
    const token = localStorage.getItem('user');
    const user = JSON.parse(localStorage.getItem("user"));
    
    return (
        <>
            {
                localStorage.getItem('token') &&
                <div className="fixed top-0 z-10 navbar bg-base-100 shadow-md shadow-slate-600">
                    <div className="flex-1">
                        <a className="btn btn-ghost text-xl">ToDo App</a>
                    </div>
                    <div className="flex gap-2">
                        {
                            token &&
                            <div className="dropdown dropdown-end flex">
                                <h2 className='text-lg pt-1'>
                                    Welcome :<span className='uppercase me-5'> {user?.username} </ span>
                                </h2>
                                <LogoutButton/>

                               
                            
                            </div>
                        }

                    </div>
                </div>
            }
        </>
    )
}


