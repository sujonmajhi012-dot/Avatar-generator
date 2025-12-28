import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'remixicon/fonts/remixicon.css'
import 'animate.css'
import { ToastContainer,toast } from 'react-toastify'

const data=[
  {
    lable:"Illustration",
    value:"illustration",
    url:"https://api.dicebear.com/7.x/avataaars/svg?seed="
  },
  {
    lable:"Cartoon",
    value:"cartoon",
    url:"https://api.dicebear.com/7.x/adventurer/svg?seed="
  },
  {
    lable:"Sketchy",
    value:"sketchy",
    url:"https://api.dicebear.com/7.x/croodles/svg?seed="
  },
  {
    lable:"Robots",
    value:"robots",
    url:"https://api.dicebear.com/7.x/bottts/svg?seed="
  },
  {
    lable:"Art",
    value:"art",
    url:"https://api.dicebear.com/7.x/pixel-art/svg?seed="
  },
  {
    lable:"Male",
    value:"male",
    url:"https://randomuser.me/api/portraits/men"
  },
  {
    lable:"Female",
    value:"female",
    url:"https://randomuser.me/api/portraits/women"
  }
]

function App() {
  const [src, setSrc] = useState(null)
  const [option, setOption]=useState('male')
  const img="https://images.unsplash.com/photo-1728577740843-5f29c7586afe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww"

  const maleAndFemaleUnique=()=>{
    const randomgenerate=Math.floor(Math.random()*99)+1;
    return randomgenerate
  }

  const generate = () =>{
    const obj=data.find((item)=>item.value === option)
    const url=obj.url;
    if (option === "male" || option === "female")
    {
      const imgUrl=`${url}/${maleAndFemaleUnique()}.jpg`
      setSrc(imgUrl)

    }
    else{
      const uniqueValue=Date.now()
      const imageUrl=`${url}${uniqueValue}`
      console.log(imageUrl)
      setSrc(imageUrl)
    }
    


  }
  const download=(url)=>{
    const a=document.createElement("a")
    a.href=url;
    a.download=`${Date.now()}.jpg`
    a.click()
    a.remove()
  }
  const copy=(url)=>{
    navigator.clipboard.writeText(url);
    toast.success("Image url Copid",{position:"top-center"})

  }

  const onOptionChange=(e)=>{
    const value=e.target.value
    setOption(value)
  }

  useEffect(()=>{
    generate()

  },[option])



  return (
    <>
      <div className="animate_animated animate_fadeIn min-h-screen px-4 sm:px-6 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center text-white ">
        <div className='animate_animated animate__bounceIn gap-6 flex flex-col items-center w-full max-w-md rounded-2xl shadow-xl backdrop-blur-xl border border-slate-700 p-6 sm:p-8 md:p-10'>
          <img src={src || img} alt="" 
          className='w-24 h-24 
    sm:w-28 sm:h-28 
    md:w-32 md:h-32 
     rounded-full border-4 border-slate-700 shadow-lg object-cover'
          />
          <div className='text-center'>
            <h1 className='text-xl sm:text-2xl md:text-3xl font-bold tracking-wide'>Avatar Generator</h1>
            <p className='text-slate-300'>Generate unlimited Avatar for your website</p>
          </div>
          
          <div className='w-full space-y-4'>
            <select name="" id="" className='w-full p-3 rounded-xl bg-slate-900/60' value={option} onChange={onOptionChange}>
              {
                data.map((item, index)=>(
                  <option value={item.value} key={index}>{item.lable}</option>
                ))
              }
            </select>
            <div className='w-full p-3 rounded-xl bg-slate-900/60 overflow-hidden'>
              {src}
            </div>

          </div >
          <div className='flex w-full gap-4'> 
            <button onClick={generate} className='flex-1 bg-linear-to-r from-rose-500 to-orange-600 font-medium rounded-lg  py-3 sm:py-2 px-2 sm:px-0 text-xs sm:text-lg hover:scale-105 transition:transform '>
            <i className="ri-arrow-right-up-line mr-1"></i>
            Change
          </button>
          <button onClick={()=>download(src)} className='flex-1 bg-linear-to-r from-green-500 to-cyan-600 font-medium rounded-lg py-3 sm:py-2 px-2 sm:px-0 text-xs sm:text-lg hover:scale-105 transition:transform '>
            <i className="ri-download-line mr-1"></i>
            Download
          </button>
          <button onClick={()=>copy(src)} className='flex-1 bg-linear-to-r from-orange-500 to-amber-900 font-medium sm:font-medium rounded-lg py-3 sm:py-2 px-2 sm:px-0 text-xs sm:text-lg  hover:scale-105 transition:transform '>
            <i className="ri-file-copy-line mr-1"></i>
            Copy
          </button>
          </div>
          



        </div>
        
        
        
      </div>
      <ToastContainer/> 
    </>
  )
}

export default App
