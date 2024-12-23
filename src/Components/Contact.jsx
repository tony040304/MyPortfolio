import React from 'react'
import '../Style/Contact.css'
import { SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NavBar2 from './NavBar2';

const Contact = () => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText("antoniotorralba0403@gmail.com")
        .then(() => {
          toast.info('Mail copiado', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            });
        })
        .catch(err => {
            toast.error('Error al copiar el correo: ', err, {
              position: "top-center",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "light",
              });
        });
};

  return (
    <div className='contactsContainer'>
      <NavBar2 />
      <div className='Contact'>
        <div className='divh3'>
          <h3 className='h3'>My Mail</h3>
        </div>
        <SiGmail onClick={copyToClipboard} className='icon' />
      </div>
      <div className='Contact'>
        <div className='divh3'>
          <h3 className='h3'>My Linkedin</h3>
        </div>
        <a href="https://www.linkedin.com/in/antonio-torralba-6459692a5/" target='blank'>
          <FaLinkedin className='icon' />
        </a>
      </div>
      <div className='Contact'>
        <div className='divh3'>
          <h3 className='h3'>My WhatsApp</h3>
        </div>
        <a href="https://wa.me/5403416465444" target='blank'>
          <BsWhatsapp className='icon' />
        </a>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Contact