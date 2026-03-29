import React, { useState, useEffect } from 'react';

const STATUS_OPTIONS = {
  TODO: '未着手',
  DOING: '進行中',
  DONE: '完了',
};

const App = () => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('project-tracker-data');
    return saved ? JSON.parse(saved) : [];
  });
  const [newProjectName, setNewProjectName] = useState('');

  // Save to localStorage whenever projects change
  useEffect(() => {
    localStorage.setItem('project-tracker-data', JSON.stringify(projects));
  }, [projects]);

  const addProject = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProject = {
      id: Date.now(),
      name: newProjectName,
      status: STATUS_OPTIONS.TODO,
      createdAt: new Date().toISOString(),
    };

    setProjects([newProject, ...projects]);
    setNewProjectName('');
  };

  const updateStatus = (id, newStatus) => {
    setProjects(
      projects.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
    );
  };

  const deleteProject = (id) => {
    if (window.confirm('このプロジェクトを削除しますか？')) {
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  // Dashboard calculations
  const total = projects.length;
  const counts = {
    [STATUS_OPTIONS.TODO]: projects.filter((p) => p.status === STATUS_OPTIONS.TODO).length,
    [STATUS_OPTIONS.DOING]: projects.filter((p) => p.status === STATUS_OPTIONS.DOING).length,
    [STATUS_OPTIONS.DONE]: projects.filter((p) => p.status === STATUS_OPTIONS.DONE).length,
  };

  const progressPercentage = total > 0 ? Math.round((counts[STATUS_OPTIONS.DONE] / total) * 100) : 0;

  const getStatusClass = (status) => {
    if (status === STATUS_OPTIONS.TODO) return 'status-todo';
    if (status === STATUS_OPTIONS.DOING) return 'status-doing';
    if (status === STATUS_OPTIONS.DONE) return 'status-done';
    return '';
  };

  return (
    <div className="container">
      <header>
        <h1>Project Tracker</h1>
        <p style={{ color: 'var(--text-muted)' }}>進捗を管理して、目標を達成しましょう。</p>
      </header>

      {/* Dashboard Section */}
      <section className="dashboard">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">全プロジェクト</span>
            <span className="stat-value">{total}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">完了済み</span>
            <span className="stat-value">{counts[STATUS_OPTIONS.DONE]}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">進行中</span>
            <span className="stat-value">{counts[STATUS_OPTIONS.DOING]}</span>
          </div>
        </div>

        <div className="progress-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span className="stat-label">全体進捗</span>
            <span className="stat-label">{progressPercentage}%</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </section>

      {/* Add Project Section */}
      <form className="add-form" onSubmit={addProject}>
        <input
          type="text"
          placeholder="新しいプロジェクト名を入力..."
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
        />
        <button type="submit" className="add-btn">
          追加
        </button>
      </form>

      {/* Project List Section */}
      <section className="project-list">
        {projects.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20px' }}>
            プロジェクトがありません。新しく追加してみましょう！
          </p>
        ) : (
          projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-info">
                <h3>{project.name}</h3>
                <span className={`status-badge ${getStatusClass(project.status)}`}>
                  {project.status}
                </span>
              </div>
              
              <div className="project-actions">
                <select
                  value={project.status}
                  onChange={(e) => updateStatus(project.id, e.target.value)}
                >
                  <option value={STATUS_OPTIONS.TODO}>{STATUS_OPTIONS.TODO}</option>
                  <option value={STATUS_OPTIONS.DOING}>{STATUS_OPTIONS.DOING}</option>
                  <option value={STATUS_OPTIONS.DONE}>{STATUS_OPTIONS.DONE}</option>
                </select>
                
                <button
                  className="delete-btn"
                  onClick={() => deleteProject(project.id)}
                  aria-label="Delete"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <footer style={{ marginTop: '60px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        &copy; 2026 Project Management Tool. Built with React.
      </footer>
    </div>
  );
};

export default App;
