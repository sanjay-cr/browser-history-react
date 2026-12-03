import {useState} from 'react'
import './index.css'
import HistoryItem from '../HistoryItem'

const BrowserHistory = ({historyList}) => {
    const [searchInput, setSearchInput] = useState('')
    const filteredHistoryList = historyList.filter(eachItem =>
        eachItem.title.toLowerCase().includes(searchInput.toLowerCase()) ||
        eachItem.domainUrl.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
        <div className='browser-history-container'>
            <header className='nav-bar'>
                <div className='brand-mark' aria-hidden='true'>
                    <svg width='22' height='22' viewBox='0 0 24 24' fill='none'>
                        <path d='M3.5 11.5a8.5 8.5 0 1 1 2.2 5.7' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' />
                        <path d='M3.5 5.5v6h6M12 7.5v5l3.2 2' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' />
                    </svg>
                </div>
                <div>
                    <p className='brand-name'>Browsing activity</p>
                    <h1>History</h1>
                </div>
            </header>

            <main className='history-content'>
                <section className='history-panel' aria-labelledby='history-heading'>
                    <div className='history-heading'>
                        <div>
                            <p className='eyebrow'>YOUR ACTIVITY</p>
                            <h2 id='history-heading'>Recently visited</h2>
                            <p className='history-subtitle'>Pick up where you left off.</p>
                        </div>
                        <span className='history-count' aria-live='polite'>
                            {filteredHistoryList.length} {filteredHistoryList.length === 1 ? 'visit' : 'visits'}
                        </span>
                    </div>

                    <label className='search-wrap'>
                        <svg width='18' height='18' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                            <circle cx='10.8' cy='10.8' r='6.8' stroke='currentColor' strokeWidth='1.8' />
                            <path d='m16 16 4.2 4.2' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' />
                        </svg>
                        <input
                            type='search'
                            placeholder='Search by page or website'
                            aria-label='Search browsing history'
                            value={searchInput}
                            onChange={event => setSearchInput(event.target.value)}
                        />
                    </label>

                    <div className='list-caption'>
                        <span>Websites</span>
                        <span>{filteredHistoryList.length} results</span>
                    </div>

                    <div className='history-list'>
                        {filteredHistoryList.length > 0 ? (
                            <ul>
                                {filteredHistoryList.map(eachItem => (
                                    <li key={eachItem.id}>
                                        <HistoryItem historyItem={eachItem} />
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className='empty-state'>
                                <span className='empty-state-icon' aria-hidden='true'>
                                    <svg width='21' height='21' viewBox='0 0 24 24' fill='none'>
                                        <circle cx='10.8' cy='10.8' r='6.8' stroke='currentColor' strokeWidth='1.7' />
                                        <path d='m16 16 4.2 4.2' stroke='currentColor' strokeWidth='1.7' strokeLinecap='round' />
                                    </svg>
                                </span>
                                <h3>{searchInput ? 'No matching pages' : 'No history yet'}</h3>
                                <p>{searchInput ? 'Try another page title or website.' : 'Your visited pages will show up here.'}</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    )
}

export default BrowserHistory
