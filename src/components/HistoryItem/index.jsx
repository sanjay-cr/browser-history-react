import './index.css'

const HistoryItem = ({historyItem}) => (
    <article className='history-item'>
        <time className='history-time'>{historyItem.timeAccessed}</time>
        <img className='history-favicon' src={historyItem.logoUrl} alt='' />
        <div className='history-details'>
            <p className='history-title'>{historyItem.title}</p>
            <p className='history-domain'>{historyItem.domainUrl}</p>
        </div>
    </article>
)

export default HistoryItem
