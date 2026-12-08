Chat AI — a responsive chat app for OpenAI's Chat Completions API, built with Next.js, React, TypeScript and Tailwind CSS.

## Component tree

Arrows show which components render or wrap others. HTML elements, icons, and most basic UI components are omitted for readability. Conditional branches are labeled; the two route pages are alternatives.

```mermaid
flowchart TD
    Root["RootLayout"] --> App["AppShell"]
    App --> Toast["ToastProvider"]
    Toast --> API["ApiKeyProvider"]
    Toast --> ToastMessage["ToastMessage (when active)"]

    API --> Chats["ChatsProvider"]
    API --> KeyModal["ApiKeyModal"]
    KeyModal --> Modal["Modal"]
    Modal --> KeyForm["ApiKeyForm (when open)"]
    KeyForm --> FAQ["ApiKeyFaq"]

    Chats --> Desktop["Sidebar (desktop)"]
    Chats --> TopBar["TopBar"]
    Chats --> Scroll["ScrollContainerContext.Provider"]
    Chats --> Drawer["MobileDrawer"]
    Chats --> Leave["LeaveWarning → Modal"]

    Desktop --> Logo["Logo"]
    Desktop --> History["HistoryList"]
    Desktop --> Guest["GuestCard"]
    Drawer --> MobileSidebar["Sidebar (when open; same subtree)"]

    Scroll --> Home["NewChatPage — /"]
    Scroll --> ChatPage["ChatPage — /c/?id=..."]

    Home --> Welcome["WelcomeScreen"]
    Welcome --> Cards["QuickstartCard × 4"]
    Home --> HomeBar["ComposerBar"]
    HomeBar --> HomeComposer["Composer"]

    ChatPage --> Suspense["Suspense"]
    Suspense --> Route["ChatRoute"]
    Suspense -. fallback .-> Loading["LoadingChats"]
    Route -. loading .-> Loading
    Route -. storage error .-> Failed["LoadFailed → EmptyState"]
    Route -. missing chat .-> Missing["ChatNotFound → EmptyState"]
    Route -. chat found .-> View["ChatView"]
```

`AppShell` persists while the route switches between `NewChatPage` and `ChatPage`. The providers make shared state available through hooks such as `useChats()` and `useApiKey()`. `ScrollContainerContext.Provider` exposes the main scroll container to the route content.

### Conversation components

`ChatView` renders the visible message thread and the message composer. Each assistant message shows content according to its response state.

```mermaid
flowchart TD
    View["ChatView"] --> User["UserBubble (per user message)"]
    View --> Assistant["AssistantBubble (per assistant message)"]
    View --> Bar["ComposerBar"]

    Assistant --> Avatar["Avatar"]
    Assistant -. error .-> Error["ToastMessage"]
    Assistant -. waiting .-> Typing["TypingDots"]
    Assistant -. content .-> Markdown["Markdown"]
    Markdown --> ReactMarkdown["ReactMarkdown"]
    ReactMarkdown --> Code["CodeBlock (for code blocks)"]

    Assistant --> Actions["ResponseActions (when shown)"]
    Assistant --> Feedback["FeedbackPrompt (when shown)"]

    Bar --> Jump["JumpToBottom (when scrolled up)"]
    Bar --> Composer["Composer"]
    Composer --> Textarea["Textarea"]
    Composer --> Button["Button"]
```

Source files: [AppShell](src/app/AppShell.tsx), [new chat page](src/app/page.tsx), [chat route](src/app/c/page.tsx), and [ChatView](src/features/chat/ChatView.tsx).
