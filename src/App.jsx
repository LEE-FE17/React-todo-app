import { useState, useEffect, useRef } from "react";
import "./App.css";

/* Custom Hook - 현재 시간 */
function useClock() {
  const [time, setTime] = useState(new Date());
  // 시간 로직을 App과 분리해서 재사용 가능하게 만들기 위해 

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    // setInterval은 1초마다 코드를 실행하는 함수, {} : JSX 안에서 JS 쓰려고
    

    return () => clearInterval(timer);
  }, []);
  // []); 처음 한 번만 실행하려고

  return time;
}

/* 랜덤 명언 컴포넌트 */
function Quote() {
  // 여러 개를 배열에 넣는 이유 : 랜덤으로 하나 선택하기 위해서
  // Quote : 현재 화면에 보여줄 명언
  const quotes = [
    "행동이 모든 성공의 기본 열쇠다.",
    "오늘 걷지 않으면 내일은 뛰어야 한다.",
    "포기하지 않으면 실패도 아니다.",
    "작은 성취가 큰 변화를 만든다."
  ]

  const [quote, setQuote] = useState("");

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quote.length);
    setQuote(quotes[randomIndex]);
  };

  useEffect(() => {
    getRandomQuote();    
  }, []);

  return (
    <div>
      <div className="quote">
        💬 {quote}
      </div>
      <button onClick={getRandomQuote}>
        다른 명언 보기
      </button>
    </div>
  );
}
// onclick에 함수 실행이 아니라 함수 "이름"을 넣는 이유 : 렌더링 할 때 바로 실행되지 않게 하기 위해

/* 메인 App */
function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const inputRef = useRef(null); // useRef 사용 : 값이 바뀌어도 리렌더링이 일어나지 않고, 특정 DOM 요소(input)에 직접 접근 가능 

  const time = useClock(); // Custom Hook 사용 

  /* Todo 추가 */
  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInput("");
    inputRef.current.focus();
  };
  // ...todos 기존 배열 복사 (불변성 유지)

  /* Todo 삭제 */
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  /* Todo 수정 */
  const editTodo = (id) => {
    const newText = prompt("수정할 내용을 입력하세요");
    if (!newText) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };
  // map을 사용하는 이유 : 배열의 특정 요소만 수정하기 위해, key : React가 리스트 구분하려고

  /* 완료 토글 */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="container">
      <h1>📝 Todo App</h1>

      <div className="clock">
        ⏰ 현재 시간: {time.toLocaleTimeString()}
      </div>

      <Quote />

      <div className="input-area">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="할 일을 입력하세요"
        />
        <button onClick={addTodo}>추가</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
                cursor: "pointer"
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => editTodo(todo.id)}>수정</button>
            <button onClick={() => deleteTodo(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;