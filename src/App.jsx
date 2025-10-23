import { use, useState } from 'react'
import './App.css'

function App() {

  let [글제목, 글제목변경] = useState(['남자 코트 추천', '맛집 추천' , '카페 추천']);
  let [좋아요수, 좋아요수변경] = useState([0,0,0]);
  let [modal, setModal] = useState(false);

  let [title, setTitle] = useState(0);
  let [inputValue, setInputValue] = useState('');

  function 좋아요수증가(n) {
    let copy = [...좋아요수];
    copy[n] = copy[n]+1;
    좋아요수변경(copy);
  }

  function submit() {
    let copy = [...글제목];
    copy.push(inputValue);
    글제목변경(copy);
  }

  function deleteList(a) {
    let copy = [...글제목];
    copy.splice(a,1);
    글제목변경(copy);
  }

  return (
    <div className='App'>
      <div className='black-nav'>
      <h4>ReactBlog</h4> 
      </div>
      {         
          글제목.map(function(a, i){
            return (
              <div className='list' key={i}>
              <h4 onClick={()=>{modal == false ? setModal(true) : setModal(false); setTitle(i);}}> 
              {글제목[i]}<button onClick={(e)=> {e.stopPropagation(); 좋아요수증가(i)}}>👍</button>  {/*이벤트버블링방지*/}
              {좋아요수[i]}</h4>
              <p>2월 18일 발행</p>
              <button onClick={()=>deleteList(i)}>삭제</button>
              </div>
              )
          })
       }

  <input onChange={(e)=>{setInputValue(e.target.value);}}></input>
  <button onClick={submit}>글 발행</button>

  {
    modal == true ? <Modal 글제목={글제목} 글제목변경={글제목변경} title={title}/> : null
  }
  </div>
  )
}

  function Modal(props) {
    return(
      <div className="modal" style={{background:'skyblue'}}>
         <h4>{props.글제목[props.title]}</h4>  
          <p>날짜</p>
        <p>상세내용</p>
      </div>
    )
  }


export default App
