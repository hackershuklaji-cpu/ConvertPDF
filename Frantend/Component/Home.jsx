import axios from 'axios';
import React from 'react';
import { FaFilePdf } from "react-icons/fa";
import axios from 'axios';
 const Function Home(){
  const [selectedfile, setselectedfile] = usestate(null);
  const [convert,setConvert] = usestate("");
  const [Downloaderror,setDownloaderror] = usestate("");
  //console.log(selectedfile);

  const handlefilechanges (e)=>{
    setselectedfile(e.target.file[0]);
  };
  const handlesubmit= async (Event)=>{
    Event.preventdefault();
    if(!selectedfile){
      setConvert("Please select a files");
      return;
    }
    const fromData=fromData()
    fromData.append("file",selectedfile)
    try{
    const response = await axios.post("http://localhost:5173/",
       fromData,{
    responseType:"blob",
     });
     console.log(response.data);
     const url = window.URL.createobjectURL(new blob([response.data]))
     console.log(url)
     const link = document.createElement("a")
     console.log(link)
     link.href = url;
     console.log(link)
     link.setAttribute("Download",selectedfile.name.replace(/\.[^.]+$/,"")+".pdf")
     console.log(link)
     Document.body.appendchild(link)
     console.log(link)
     link.click()
     link.parentnode.removechild(link)
     setselectedfile(null)
     setDownloaderror("")
     setConvert("file succesfull convert PDF")
    }catch (error){
      console.log(error);
      if(error.response && error.response.status==400){
      setDownloaderror("error occured:",error.response.data.message);
      }else{
      setConvert();
      }
     
    } 
  }
  return (
    <>
    <div className='max-w-sreen-2xl mx-auto container px-6 py-3 mid:px-40 '>
        <div className='flex h-screen item-center justify-center'>
            <div className='border-2 border-dashed px-4 py-2 md:px-8 md:py-6 border-indigo-400 rounded-lg shadow-lg'>
            <h1 className='text-3xl font-bold text-center mb-4'>
                Convert Word to PDF Online</h1>
            <p className='text-sm text-center mb-5'>
                Easily convert word document to file formate online ,without having
                to install any software.
                 </p>
        <div className='flex flex-col item-center space-y-5'>
            <input 
            type='file'
            onChange={handlefilechanges}
            accept='.doc,docx'
            className='hidden'
            id='fileInput'
            />
            <label htmlFor='fileInput' className='w-full flex items-center px-4 py-6 bg-gray-400 text-gray-700 rounded-lg shadow-lg cursor-pointer border-blue-300 hover:bg-blue-700 duration-300 hover:text-white'>
              <FaFilePdf className='text-3xl mr-3' />
              <spam className='text-3xl mr-2'> {selectedfile?selectedfile.name:"choose FIle"}
              </spam>
            </label>
            <button
            onClick={handlesubmit} 
            disabled ={!selectedfile} 
            className='text-white bg-blue-400 hover:bg-blue-700 disabled:bg-gray-400 disabled:pointer-event-none duration-300 font-bold px-4 py-2'>
              Convet file
              </button>
              {convert &&(
                <div className='text-gray-500 text-center'>{conert}</div>
              )};
                {Downloaderror &&(
                  <div className='text-gray-500 text-center'>{Downloaderror}</div>
                )}; 
            </div>
        </div>
        </div>
    </div>
    </>
  );
};

export default Home