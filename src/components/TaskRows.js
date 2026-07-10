import './TaskRows.css';
import { IconChevronLeft, IconChevronRight } from './Icons';

function TaskRows() {
  return (
    <div className="task-rows">
      <div className="task-row task-row--teal">
        <button className="task-row__control">✕</button>
        <div className="task-row__text">
          <span className="task-row__title">Test Task 1</span>
          <span className="task-row__sep"> · </span>
          <span className="task-row__meta">Test Project</span>
          <span className="task-row__sep"> · </span>
          <span className="task-row__meta">Test Client</span>
        </div>
        <button className="task-row__control task-row__control--end">
          <IconChevronRight width={14} height={14} />
        </button>
      </div>

      <div className="task-row task-row--salmon">
        <button className="task-row__control">
          <IconChevronLeft width={14} height={14} />
        </button>
        <div className="task-row__text">
          <span className="task-row__title">Project management</span>
          <span className="task-row__sep"> · </span>
          <span className="task-row__meta">StyleCo Website Redesign</span>
          <span className="task-row__sep"> · </span>
          <span className="task-row__meta">StyleCo</span>
        </div>
        <button className="task-row__control task-row__control--end">
          <IconChevronRight width={14} height={14} />
        </button>
      </div>
    </div>
  );
}

export default TaskRows;
