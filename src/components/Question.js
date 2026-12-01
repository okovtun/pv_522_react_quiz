import "./Question.css"

function Question(props)
{
	//let { question, onClickAnswer } = props;
	return(
		<div className="content">
			<h3>{ props.question.question }</h3>
			<ul>
				{
					props.question.answers.map
					(
						(text, index) =>
						(
							<li key={index} onClick={() => props.onClickAnswer(index)} >{ text }</li>
						)
					)
				}
			</ul>
		</div>
	)
}
export default Question;