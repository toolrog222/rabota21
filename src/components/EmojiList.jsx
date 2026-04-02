

function EmojiList ({ emojis }) {


    return(
        <div className="emoji-list">
           

            {emojis.map((emoji) => {
                return (
                    <div className="emoji-list-item">
                    <span className="emoji-icon">{emoji.symbol}</span>
                <span className="emoji-title">{emoji.title}</span>
                <span className="emoji-keywords">{emoji.keywords}</span>

            </div>
                )
                })
            }

                
        </div>
    )

}

export default EmojiList;