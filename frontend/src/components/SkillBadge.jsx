export default function SkillBadge({ skill }) {
  return (
    <span className="px-4 py-2 bg-gradient-to-r from-primary-100 to-purple-100 dark:from-primary-900/30 dark:to-purple-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-200 cursor-default">
      {skill}
    </span>
  )
}
