// import React from 'react'
// import { useRef, useState, useEffect } from 'react'
// import { ToastContainer, toast } from 'react-toastify';

import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { v4 as uuidv4 } from 'uuid';



const Manager = () => {
  const ref = useRef()
  const passwordref = useRef()
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordarray, setpasswordarray] = useState([])

  useEffect(() => {
    let password = localStorage.getItem("password");
    let passwordarray;
    if (password) {
      setpasswordarray(JSON.parse(password))
    }

  }
    , [])

  const showpassword = () => {
    passwordref.current.type = "text"
    if (ref.current.src.includes("icons/crosseye.svg")) {
      ref.current.src = "icons/eye.svg"
      passwordref.current.type = "text"
    }
    else {
      ref.current.src = "icons/crosseye.svg"
      passwordref.current.type = "password"
    }

  }

  const copytext = (text) => {

    toast('Copy to clipboard!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
    navigator.clipboard.writeText(text)
  }
  const savepassword = () => {

    if(form.site.length > 3 && form.username.length > 3 && form.password.length >3){
    setpasswordarray([...passwordarray, { ...form, id: uuidv4() }])
    localStorage.setItem("password", JSON.stringify([...passwordarray, { ...form, id: uuidv4() }]))
    console.log([...passwordarray, form])
    setform({ site: "", username: "", password: "" })
    toast('Password saved', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  }

else{
toast('Error: password not saved', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
}
  }
  const editPassword = (id) => {
    console.log("Editing password with id", id)
    setform(passwordarray.filter(i => i.id === id)[0])
    setpasswordarray(passwordarray.filter(item => item.id !== id))
    // localStorage.setItem("password", JSON.stringify([...passwordarray, form]))
    // console.log([...passwordarray, form])
  }
  const deletePassword = (id) => {
    console.log("Deleting password with id", id)
    let c = confirm("Delete this password")
    if (c) {
      setpasswordarray(passwordarray.filter(item => item.id !== id))
      localStorage.setItem("password", JSON.stringify(passwordarray.filter(item => item.id !== id)))
    }
    toast('Password deleted!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  }
  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }



  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />


      

        <div className="px-2 md:px-0 md:mycontainer min-h-[83.5vh]">
          <h1 className='text-4xl text-center font-bold '>
            <span className='text-green-700 '>&lt;</span>
            <span>Pass</span><span className='text-green-700'>OP/&gt;</span>
          </h1>
          <p className='text-green-700 text-lg text-center'>Your own password Manager</p>
          <div className='text-while flex flex-col p-4  text-black-700 gap-3 items-center'>
            <input value={form.site} onChange={handlechange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type='text' name='site' id='site' />
            <div className='flex flex-col md:flex-row w-full gap-8 '>
              <input value={form.username} onChange={handlechange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1 ' type='text' name='username' id='username' />
              <div className='relative flex items-center w-full '>
                <input ref={passwordref} value={form.password} onChange={handlechange} placeholder='Enter your Password' className='rounded-full border border-green-500 w-full p-4 py-1 ' type='password' name='password' id='password' />
                <span className='absolute right-0 px-2 cursor-pointer ' onClick={showpassword}>
                  <img ref={ref} src="icons/eye.svg" alt="eye" />
                </span>
              </div>
            </div>
            <button onClick={savepassword} className='flex justify-center items-center hover:bg-green-300 bg-green-500 rounded-full gap-1 px-2 py-2 w-fit'>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="#141B34" stroke-width="1.5">
                <path d="M2.5 6C2.5 4.45956 2.5 3.68934 2.84673 3.12353C3.04074 2.80693 3.30693 2.54074 3.62353 2.34673C4.18934 2 4.95956 2 6.5 2C8.04044 2 8.81066 2 9.37647 2.34673C9.69307 2.54074 9.95926 2.80693 10.1533 3.12353C10.5 3.68934 10.5 4.45956 10.5 6C10.5 7.54044 10.5 8.31066 10.1533 8.87647C9.95926 9.19307 9.69307 9.45926 9.37647 9.65327C8.81066 10 8.04044 10 6.5 10C4.95956 10 4.18934 10 3.62353 9.65327C3.30693 9.45926 3.04074 9.19307 2.84673 8.87647C2.5 8.31066 2.5 7.54044 2.5 6Z" />
                <path d="M3.78166 14.7817C4.82852 13.7348 5.35195 13.2114 5.9721 13.0625C6.3191 12.9792 6.6809 12.9792 7.0279 13.0625C7.64805 13.2114 8.17148 13.7348 9.21834 14.7817C10.2652 15.8285 10.7886 16.3519 10.9375 16.9721C11.0208 17.3191 11.0208 17.6809 10.9375 18.0279C10.7886 18.6481 10.2652 19.1715 9.21834 20.2183C8.17148 21.2652 7.64805 21.7886 7.02791 21.9375C6.6809 22.0208 6.3191 22.0208 5.9721 21.9375C5.35195 21.7886 4.82852 21.2652 3.78166 20.2183C2.7348 19.1715 2.21137 18.6481 2.06248 18.0279C1.97917 17.6809 1.97917 17.3191 2.06248 16.9721C2.21137 16.3519 2.7348 15.8285 3.78166 14.7817Z" />
                <path d="M14 18C14 16.4596 14 15.6893 14.3467 15.1235C14.5407 14.8069 14.8069 14.5407 15.1235 14.3467C15.6893 14 16.4596 14 18 14C19.5404 14 20.3107 14 20.8765 14.3467C21.1931 14.5407 21.4593 14.8069 21.6533 15.1235C22 15.6893 22 16.4596 22 18C22 19.5404 22 20.3107 21.6533 20.8765C21.4593 21.1931 21.1931 21.4593 20.8765 21.6533C20.3107 22 19.5404 22 18 22C16.4596 22 15.6893 22 15.1235 21.6533C14.8069 21.4593 14.5407 21.1931 14.3467 20.8765C14 20.3107 14 19.5404 14 18Z" />
                <path d="M18 2V10M22 6L14 6" />
              </svg>
              Save password
            </button>
          </div>
          <div className='passwords'>
            <h2 className='font-bold text-3xl py-4'>Your Passwords</h2>
            {passwordarray.length === 0 && <div> No password to show</div>}
            {passwordarray.length != 0 &&
               <div className="">
      <table className="table-auto w-full min-w-[300px] rounded-md overflow-hidden">
                <thead className='bg-green-800 text-white'>
                  <tr>
                    <th className='py-2'>Site </th>
                    <th className='py-2'>Username</th>
                    <th className='py-2'>Password</th>
                    <th className='py-2'>Actions</th>
                  </tr>
                </thead>
                <tbody className='bg-green-300'>
                  {passwordarray.map((item, index) => {
                    return <tr key={index}>
                      <td className='text-center  py-2 border border-white flex items-center justify-center '>
                        <div className='flex items-center gap-2 justify-center'>
                          <span>{item.site}</span>

                          <div className='hugeiconcopy cursor-pointer' onClick={() => { copytext(item.site) }}> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M16.9637 8.98209C16.9613 6.03194 16.9167 4.50384 16.0578 3.45753C15.892 3.25546 15.7067 3.07019 15.5047 2.90436C14.4008 1.99854 12.7609 1.99854 9.48087 1.99854C6.20089 1.99854 4.5609 1.99854 3.45708 2.90436C3.255 3.07018 3.06971 3.25546 2.90387 3.45753C1.99799 4.56128 1.99799 6.20116 1.99799 9.48091C1.99799 12.7607 1.99799 14.4005 2.90387 15.5043C3.0697 15.7063 3.255 15.8916 3.45708 16.0574C4.50346 16.9162 6.03167 16.9608 8.98201 16.9632" />
                            <path d="M14.0283 9.02455L16.994 8.98193M14.0143 22.0013L16.9799 21.9586M21.9716 14.0221L21.9436 16.9818M9.01033 14.0357L8.98236 16.9953M11.4873 9.02455C10.6545 9.17371 9.31781 9.32713 9.01033 11.0488M19.4946 21.9586C20.3296 21.8223 21.6685 21.6894 22.0025 19.9726M19.4946 9.02455C20.3274 9.17371 21.6641 9.32713 21.9716 11.0488M11.5 21.9573C10.6672 21.8086 9.33039 21.6559 9.02197 19.9344" />
                          </svg>
                          </div>
                        </div>
                      </td>
                      <td className='text-center  py-2 border border-white  items-center justify-center '>
                        <div className='flex items-center gap-2 justify-center'>
                          <span>{item.username}</span>

                          <div className='hugeiconcopy cursor-pointer' onClick={() => { copytext(item.username) }}> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M16.9637 8.98209C16.9613 6.03194 16.9167 4.50384 16.0578 3.45753C15.892 3.25546 15.7067 3.07019 15.5047 2.90436C14.4008 1.99854 12.7609 1.99854 9.48087 1.99854C6.20089 1.99854 4.5609 1.99854 3.45708 2.90436C3.255 3.07018 3.06971 3.25546 2.90387 3.45753C1.99799 4.56128 1.99799 6.20116 1.99799 9.48091C1.99799 12.7607 1.99799 14.4005 2.90387 15.5043C3.0697 15.7063 3.255 15.8916 3.45708 16.0574C4.50346 16.9162 6.03167 16.9608 8.98201 16.9632" />
                            <path d="M14.0283 9.02455L16.994 8.98193M14.0143 22.0013L16.9799 21.9586M21.9716 14.0221L21.9436 16.9818M9.01033 14.0357L8.98236 16.9953M11.4873 9.02455C10.6545 9.17371 9.31781 9.32713 9.01033 11.0488M19.4946 21.9586C20.3296 21.8223 21.6685 21.6894 22.0025 19.9726M19.4946 9.02455C20.3274 9.17371 21.6641 9.32713 21.9716 11.0488M11.5 21.9573C10.6672 21.8086 9.33039 21.6559 9.02197 19.9344" />
                          </svg> </div> </div> </td>
                      <td className='text-center  py-2 border border-white items-center justify-center '>
                        <div className='flex items-center gap-2 justify-center'>
                          <span>{item.password}</span>

                          <div className='hugeiconcopy cursor-pointer' onClick={() => { copytext(item.password) }}> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M16.9637 8.98209C16.9613 6.03194 16.9167 4.50384 16.0578 3.45753C15.892 3.25546 15.7067 3.07019 15.5047 2.90436C14.4008 1.99854 12.7609 1.99854 9.48087 1.99854C6.20089 1.99854 4.5609 1.99854 3.45708 2.90436C3.255 3.07018 3.06971 3.25546 2.90387 3.45753C1.99799 4.56128 1.99799 6.20116 1.99799 9.48091C1.99799 12.7607 1.99799 14.4005 2.90387 15.5043C3.0697 15.7063 3.255 15.8916 3.45708 16.0574C4.50346 16.9162 6.03167 16.9608 8.98201 16.9632" />
                            <path d="M14.0283 9.02455L16.994 8.98193M14.0143 22.0013L16.9799 21.9586M21.9716 14.0221L21.9436 16.9818M9.01033 14.0357L8.98236 16.9953M11.4873 9.02455C10.6545 9.17371 9.31781 9.32713 9.01033 11.0488M19.4946 21.9586C20.3296 21.8223 21.6685 21.6894 22.0025 19.9726M19.4946 9.02455C20.3274 9.17371 21.6641 9.32713 21.9716 11.0488M11.5 21.9573C10.6672 21.8086 9.33039 21.6559 9.02197 19.9344" />
                          </svg> </div> </div> </td>
                      <td className='text-center  py-2 border border-white items-center justify-center '>
                        <div className='flex items-center justify-center gap-2'>
                          <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
                            <path d="M14.0737 3.88545C14.8189 3.07808 15.1915 2.6744 15.5874 2.43893C16.5427 1.87076 17.7191 1.85309 18.6904 2.39232C19.0929 2.6158 19.4769 3.00812 20.245 3.79276C21.0131 4.5774 21.3972 4.96972 21.6159 5.38093C22.1438 6.37312 22.1265 7.57479 21.5703 8.5507C21.3398 8.95516 20.9446 9.33578 20.1543 10.097L10.7506 19.1543C9.25288 20.5969 8.504 21.3182 7.56806 21.6837C6.63212 22.0493 5.6032 22.0224 3.54536 21.9686L3.26538 21.9613C2.63891 21.9449 2.32567 21.9367 2.14359 21.73C1.9615 21.5234 1.98636 21.2043 2.03608 20.5662L2.06308 20.2197C2.20301 18.4235 2.27297 17.5255 2.62371 16.7182C2.97444 15.9109 3.57944 15.2555 4.78943 13.9445L14.0737 3.88545Z" />
                            <path d="M13 4L20 11" />
                            <path d="M14 22L22 22" />
                          </svg></span>
                          <span className='cursor-pointer' onClick={() => { deletePassword(item.id) }}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                            <path d="M19.5 5.5L18.8803 15.5251C18.7219 18.0864 18.6428 19.3671 18.0008 20.2879C17.6833 20.7431 17.2747 21.1273 16.8007 21.416C15.8421 22 14.559 22 11.9927 22C9.42312 22 8.1383 22 7.17905 21.4149C6.7048 21.1257 6.296 20.7408 5.97868 20.2848C5.33688 19.3626 5.25945 18.0801 5.10461 15.5152L4.5 5.5" />
                            <path d="M9 11.7349H15" />
                            <path d="M10.5 15.6543H13.5" />
                            <path d="M3 5.5H21M16.0555 5.5L15.3729 4.09173C14.9194 3.15626 14.6926 2.68852 14.3015 2.39681C14.2148 2.3321 14.1229 2.27454 14.0268 2.2247C13.5937 2 13.0739 2 12.0343 2C10.9686 2 10.4358 2 9.99549 2.23412C9.89791 2.28601 9.80479 2.3459 9.7171 2.41317C9.32145 2.7167 9.10044 3.20155 8.65842 4.17126L8.05273 5.5" />
                          </svg></span>

                        </div> </td>
                    </tr>
                  })}
                </tbody>
              </table> 
              </div>}
          </div>
        </div>
        
      
    </>

  )
}

export default Manager
