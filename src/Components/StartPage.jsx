function StartPage(props) {
  return (
    <div className="front-page">
      <h1 className="title">QUIZZICA!</h1>
      <h5 className="des">🚀 “Challenge yourself. Beat the score. Be the champ.”</h5>
      <button className="start-button" onClick={props.onStart}>
        Start Quiz
      </button>
    </div>
  )
}

export default StartPage
