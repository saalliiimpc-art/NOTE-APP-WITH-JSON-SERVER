import { useState,useEffect } from "react"
import axios, { all } from "axios"
import "./note.css";
export default function Notejs(){

    const[title,setTitle]=useState("")
    const[content,setContent]=useState("")
    const[color,setColor]=useState("")
    
    
    const[allnotes,setAllnotes]=useState([])
    
    async function createnote(e){

        e.preventDefault();

        if(title.trim()===""){
            return alert("pls enter title")
        }else if(content.trim()===""){
            return alert("pls enter content")
        }else if(color===""){
            return alert("pls enter color")
        }else{
            try{
                const res=await axios.post("http://localhost:3001/notes",{
                    title:title,
                    content:content,
                    color:color
                });
                setAllnotes((prevNotes) =>[...prevNotes, res.data]);


                console.log(res.data);
                setTitle("");
                setContent("");
                setColor("");
                alert("Note created successfully!");
            }catch(error){
                alert(error.message)
            }
        }

    }

    async function takedata(){
        const response= await axios.get("http://localhost:3001/notes");
        setAllnotes(response.data)

    }

    useEffect(()=>{
        takedata()
    },[])

    async function deletee (id){
        try{
            await axios.delete(`http://localhost:3001/notes/${id}`);

            setAllnotes(
                allnotes.filter((note)=>note.id !==id)
            )
            alert("Note deleted successfully!");
        }catch(error){
            alert(error.message)
        }
    }
    
    return(
        <>
            <div>
                <form id="form" onSubmit={createnote}>
                    <input
                        type="text"
                        placeholder="give the title"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value.toLocaleUpperCase())}
                    />
                
                    <textarea
                        name="content"
                        id="content"
                        placeholder="▤ Write your note here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                    <select
                       
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    >   
                        <option value="">Select Color</option>
                        <option value="#F9A8D4" style={{ backgroundColor:"#F9A8D4"}}></option>
                        <option value="#BFDBFE" style={{ backgroundColor:"#BFDBFE"}}></option>
                        <option value="#BBF7D0" style={{ backgroundColor:"#BBF7D0"}}></option>
                        <option value="#DDD6FE" style={{ backgroundColor:"#DDD6FE"}}></option>
                    </select>

                    <button type="submit">Save Note</button>
                </form>
            </div>
            <div className="notes-container">
                {allnotes.map((note) => (
                    <div
                        className="note-card"
                        key={note.id}
                        style={{ backgroundColor: note.color || "white" }}
                    >
                        <h2>{note.title}</h2>

                        <p>{note.content}</p>

                        <div className="note-actions">
                            <button className="edit-btn">Edit</button>
                            <button
                                className="delete-btn"
                                onClick={() => deletee(note.id)}>Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            
        
        </>
    )
}