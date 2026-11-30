import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios'
import noteService from './services/notes'

const Note = ({ note, toggleImportance }) => {
  const label = note.important
    ? 'make not important' : 'make important'
  return (
    <li key={note?.id}>
      {note.content}
      <button onClick={toggleImportance}>{label}</button>
    </li>
  )
}

const promise = axios.get('http://localhost:3001/notes')
console.log(promise)

// const promise2 = axios.get('http://localhost:3001/foobar')
// console.log(promise2) Uncaught (in promise) AxiosError: Request failed with status code 404


const App = (props) => {
  // const { notes } = props
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState("Input note")
  const [showAll, setShowAll] = useState(true)
  const notesToShow = showAll
    ? notes
    : notes.filter(note => note.important === true)

  const addNote = (event) => {
    event.preventDefault()
    const noteObject = {
      content: newNote,
      important: Math.random() < 0.5,
      id: String(notes.length + 1),
    }

      axios
    .post('http://localhost:3001/notes', noteObject)
    .then(response => {
      setNotes(notes.concat(response.data))
      setNewNote('')
    })

    // setNotes(notes.concat(noteObject))
    setNewNote('')
  }

  const handleNoteChange = (event) => {
    console.log(event.target.value)
    setNewNote(event.target.value)
  }

  // useEffect(() => {
  //   console.log('effect')
  //   axios
  //     .get('http://localhost:3001/notes')
  //     .then(response => {
  //       console.log('promise fulfilled')
  //       setNotes(response.data)
  //     })
  // }, [])

  useEffect(() => {
    noteService
      .getAll()
      .then(response => {
        setNotes(response.data)
      })  
  }, [])
  console.log('render', notes.length, 'notes')

const toggleImportanceOf = id => {
  const note = notes.find(n => n.id === id)
  const changedNote = { ...note, important: !note.important }

  noteService
    .update(id, changedNote).then(returnedNote => {
      setNotes(notes.map(note => note.id === id ? returnedNote : note))
    })

    .catch(error => {
      alert(
        `the note '${note.content}' was already deleted from server`
      )
      setNotes(notes.filter(n => n.id !== id))
    })
}

  return (
    <div>
      <h1>Notes</h1>
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? 'important' : 'all'}
        </button>
      </div>
      <ul>
        {notesToShow?.map(note => 
          <Note 
            key={note.id} 
            note={note} 
            toggleImportance={() => toggleImportanceOf(note.id)}
          />
        )}
      </ul>
        <form onSubmit={addNote}>
           <input
            value={newNote}
            onChange={handleNoteChange}        
          />
          <button type="submit">save</button>
      </form>
    </div>
  )
}

export default App
