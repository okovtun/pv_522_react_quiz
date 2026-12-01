import './ProgressBar.css';

function ProgressBar(props)
{
	return (
		<div className="progress-bar">
			<div	className="progress-bar-fill"
					style={{ width: `${props.percent}%`, background: 'green' }} >
				
			</div>
		</div>
	)
}
export default ProgressBar;