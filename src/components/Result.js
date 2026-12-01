function Result(props)
{
	return (
		<h1>Правильных ответов: {props.correctAnswers} из { props.total }</h1>
	)
}
export default Result;