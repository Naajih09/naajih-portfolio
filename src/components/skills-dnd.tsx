// dnd kit (dndkit.com, MIT): drag + keyboard sortable skills chips.
// Lazy-loaded so the drag engine stays out of the first paint bundle.
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableSkill({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  return (
    <motion.span
      ref={setNodeRef}
      className={`chip draggable${isDragging ? ' dragging' : ''}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      layout
      {...attributes}
      {...listeners}
      aria-label={`${id} — drag to reorder`}
    >
      ⠿ {id}
    </motion.span>
  )
}

export default function SkillsDnd({ initial }: { initial: string[] }) {
  const [skills, setSkills] = useState(initial)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e
    if (over && active.id !== over.id) {
      setSkills(s => arrayMove(s, s.indexOf(String(active.id)), s.indexOf(String(over.id))))
    }
  }
  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={skills} strategy={rectSortingStrategy}>
        <div className="chips skills">
          {skills.map(s => <SortableSkill key={s} id={s} />)}
        </div>
      </SortableContext>
    </DndContext>
  )
}
