import React from 'react'
import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import Script from 'next/script';
// import { ToastContainer } from 'react-toastify';
import isEmpty from '../utils/is-empty';

 const Layout = ({title= "Title", description= "Description", keywords="", className = "", children}) => (
     <>
         <Head>
         <meta charSet="UTF-8" />
         <meta name="viewport" content="width=device-width, initial-scale=1.0" />
         <link rel="icon" href="/assets/images/favicon.ico"/>
             <title>{title}</title>
             <meta name="description" content={description}/>
             <meta name="keywords" content={!isEmpty(keywords) ? keywords : 'Web designer, web developer, PHP developer'} />
            
         </Head>
         <Navbar />

        {/* <div className={className}> */}
        {/* <ToastContainer /> */}
            {children}
            <Footer />
        {/* </div> */}
      
 
</>
 )
export default Layout;