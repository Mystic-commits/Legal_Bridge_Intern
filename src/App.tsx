/**
 * Legal Bridge - Document Editor with Real-Time Pagination
 */

import { Editor, Header } from './components';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 relative overflow-hidden">
        <Editor />
      </main>
    </div>
  );
}

export default App;
