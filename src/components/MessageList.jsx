 
 const MessageList = () => {
  const messages = [];
  // Uncomment the line below to test with actual messages:
  // const messages = ["Hello!", "How are you?", "React is awesome!"];
  
  return (
    <div className="component-section">
      <h2>Exercise 7: Message List</h2>
      {messages.length === 0 ? (
        <p className="no-messages">No new messages</p>
      ) : (
        <ul>
          {messages.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MessageList;
