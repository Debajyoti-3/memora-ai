import { Sidebar } from "../features/chat/components/Sidebar";
import { ChatArea } from "../features/chat/components/ChatArea";
import { ProfileModal } from "../features/memories/components/ProfileModal";
import { useChatWorkspace } from "../features/chat/hooks/useChatWorkspace";

export const Dashboard = ({ user, setUser, setView }) => {
  const {
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setActiveConversationId,
    isConversationsLoading,
    conversations,
    activeConversationId,
    confirmDeleteId,
    setConfirmDeleteId,
    editingConvId,
    setEditingConvId,
    editTitle,
    setEditTitle,
    menuOpenConvId,
    setMenuOpenConvId,
    handleRenameConversation,
    handleDeleteConversation,
    setIsProfileOpen,
    userInitial,
    handleLogout,
    toggleSidebarCollapsed,
    messages,
    isMessagesLoading,
    isTyping,
    inputText,
    setInputText,
    handleSendMessage,
    handleKeyDown,
    handleCopyCode,
    copiedIndex,
    handleRetryMessage,
    textInputRef,
    feedEndRef,
    isProfileOpen,
    isMemoriesLoading,
    memories,
    deletingMemoryConfirmId,
    setDeletingMemoryConfirmId,
    isDeletingMemoryId,
    handleDeleteMemory,
    autoSpeakReplies,
    handleAutoSpeakChange,
    isSpeechSynthesisSupported,
    isSpeaking,
    speakingMessageId,
    speechErrorMessage,
    speakText,
    stopSpeaking,
  } = useChatWorkspace({ user, setUser, setView });
  return (
    <div className="dashboard-container">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        setView={setView}
        setActiveConversationId={setActiveConversationId}
        isConversationsLoading={isConversationsLoading}
        conversations={conversations}
        activeConversationId={activeConversationId}
        confirmDeleteId={confirmDeleteId}
        setConfirmDeleteId={setConfirmDeleteId}
        editingConvId={editingConvId}
        setEditingConvId={setEditingConvId}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        menuOpenConvId={menuOpenConvId}
        setMenuOpenConvId={setMenuOpenConvId}
        handleRenameConversation={handleRenameConversation}
        handleDeleteConversation={handleDeleteConversation}
        setIsProfileOpen={setIsProfileOpen}
        user={user}
        userInitial={userInitial}
        handleLogout={handleLogout}
      />

      <ChatArea
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        toggleSidebarCollapsed={toggleSidebarCollapsed}
        activeConversationId={activeConversationId}
        conversations={conversations}
        messages={messages}
        isMessagesLoading={isMessagesLoading}
        isTyping={isTyping}
        userInitial={userInitial}
        inputText={inputText}
        setInputText={setInputText}
        handleSendMessage={handleSendMessage}
        handleKeyDown={handleKeyDown}
        handleCopyCode={handleCopyCode}
        copiedIndex={copiedIndex}
        handleRetryMessage={handleRetryMessage}
        autoSpeakReplies={autoSpeakReplies}
        onAutoSpeakChange={handleAutoSpeakChange}
        isSpeechSynthesisSupported={isSpeechSynthesisSupported}
        isSpeaking={isSpeaking}
        speakingMessageId={speakingMessageId}
        speechErrorMessage={speechErrorMessage}
        speakText={speakText}
        stopSpeaking={stopSpeaking}
        textInputRef={textInputRef}
        feedEndRef={feedEndRef}
      />

      <ProfileModal
        isProfileOpen={isProfileOpen}
        setIsProfileOpen={setIsProfileOpen}
        user={user}
        userInitial={userInitial}
        isMemoriesLoading={isMemoriesLoading}
        memories={memories}
        deletingMemoryConfirmId={deletingMemoryConfirmId}
        setDeletingMemoryConfirmId={setDeletingMemoryConfirmId}
        isDeletingMemoryId={isDeletingMemoryId}
        handleDeleteMemory={handleDeleteMemory}
      />
    </div>
  );
};
