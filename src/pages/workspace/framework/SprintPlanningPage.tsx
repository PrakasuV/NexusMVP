import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GitBranch } from 'lucide-react';
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { useNexusStore } from '../../../store/useStore';
import { generateId } from '../../../utils/helpers';
import type { SprintColumn, SprintItem } from '../../../types';
import styles from './Framework.module.css';
import boardStyles from './SprintBoard.module.css';

const COLUMNS: { id: SprintColumn; label: string; color: string }[] = [
  { id: 'backlog', label: 'Backlog', color: 'var(--text-ghost)' },
  { id: 'sprint-1', label: 'Sprint 1', color: 'var(--primary)' },
  { id: 'sprint-2', label: 'Sprint 2', color: 'var(--cyan)' },
  { id: 'done', label: 'Done', color: 'var(--accent-emerald)' },
];

export default function SprintPlanningPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const features = useNexusStore((s) => s.features);
  const mvpFeatures = useNexusStore((s) => s.mvpFeatures);
  const sprintItems = useNexusStore((s) => s.sprintItems);
  const setSprintItems = useNexusStore((s) => s.setSprintItems);
  const moveSprintItem = useNexusStore((s) => s.moveSprintItem);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  // Initialize sprint items from features (if not already done)
  useEffect(() => {
    if (sprintItems.length === 0 && features.length > 0) {
      const featureSource = mvpFeatures.length > 0
        ? mvpFeatures.filter((f) => f.mvpCategory !== 'wont-have')
        : features;

      const items: SprintItem[] = featureSource.map((f, i) => ({
        id: generateId(),
        featureId: f.id,
        column: 'backlog' as SprintColumn,
        order: i,
      }));

      // TODO BACKEND API CALL
      // Endpoint: POST /api/sprints
      // Payload: { items }

      setSprintItems(items);
    }
  }, [features, mvpFeatures, sprintItems.length, setSprintItems]);

  const getFeatureTitle = (featureId: string) => {
    return features.find((f) => f.id === featureId)?.title || 'Unknown Feature';
  };

  const getFeaturePriority = (featureId: string) => {
    return features.find((f) => f.id === featureId)?.priority || 'medium';
  };

  const getColumnItems = (columnId: SprintColumn) => {
    return sprintItems
      .filter((item) => item.column === columnId)
      .sort((a, b) => a.order - b.order);
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const toColumn = destination.droppableId as SprintColumn;
    const newOrder = destination.index;

    moveSprintItem(draggableId, toColumn, newOrder);
    setStageCompleted(7);
  };

  const priorityDot: Record<string, string> = {
    critical: '#ef4444',
    high: '#f97316',
    medium: '#eab308',
    low: '#22c55e',
  };

  return (
    <div className={styles.page} style={{ maxWidth: '1200px' }}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <GitBranch size={14} />
          Stage 7 — Sprint Planning
        </div>
        <h2 className={styles.title}>Sprint Planning Board</h2>
        <p className={styles.subtitle}>
          Drag features between columns to plan your sprints.
        </p>
      </div>

      {sprintItems.length === 0 ? (
        <div className={styles.emptyInline}>
          <h3>No features to plan</h3>
          <p>Generate MVP scope first to populate your sprint backlog.</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className={boardStyles.board}>
            {COLUMNS.map((col) => (
              <div key={col.id} className={boardStyles.column}>
                <div className={boardStyles.columnHeader}>
                  <div
                    className={boardStyles.columnDot}
                    style={{ background: col.color }}
                  />
                  <span className={boardStyles.columnTitle}>{col.label}</span>
                  <span className={boardStyles.columnCount}>
                    {getColumnItems(col.id).length}
                  </span>
                </div>

                <Droppable droppableId={col.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`${boardStyles.columnBody} ${
                        snapshot.isDraggingOver ? boardStyles.columnDragOver : ''
                      }`}
                    >
                      {getColumnItems(col.id).map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`${boardStyles.sprintCard} ${
                                snapshot.isDragging ? boardStyles.sprintCardDragging : ''
                              }`}
                            >
                              <div className={boardStyles.cardTitle}>
                                {getFeatureTitle(item.featureId)}
                              </div>
                              <div className={boardStyles.cardMeta}>
                                <span
                                  className={boardStyles.priorityDot}
                                  style={{ background: priorityDot[getFeaturePriority(item.featureId)] }}
                                />
                                <span>{getFeaturePriority(item.featureId)}</span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      )}

      <div className={styles.btnRow} style={{ marginTop: 'var(--space-8)' }}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate(`/workspace/project/${projectId}/framework/mvp`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => {
            setStageCompleted(7);
            navigate(`/workspace/project/${projectId}/framework/feedback`);
          }}
        >
          Next: Feedback →
        </button>
      </div>
    </div>
  );
}
