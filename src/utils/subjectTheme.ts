import { SubjectArea } from '../types/curriculum';

export function getSubjectTextClass(subject: SubjectArea): string {
  switch (subject) {
    case 'Chemistry':
      return 'text-[#416C65] dark:text-[#7BB5AB]';
    case 'Biology':
      return 'text-[#76566E] dark:text-[#C39CB9]';
    case 'Physics':
      return 'text-[#A16A38] dark:text-[#D6A06E]';
    case 'Environmental Science':
      return 'text-[#4F6349] dark:text-[#96B38C]';
  }
}

export function getSubjectDotColor(subject: SubjectArea): string {
  switch (subject) {
    case 'Chemistry':
      return 'bg-[#416C65] dark:bg-[#7BB5AB]';
    case 'Biology':
      return 'bg-[#76566E] dark:bg-[#C39CB9]';
    case 'Physics':
      return 'bg-[#A16A38] dark:bg-[#D6A06E]';
    case 'Environmental Science':
      return 'bg-[#4F6349] dark:bg-[#96B38C]';
  }
}

export function getSubjectTopRuleClass(subject: SubjectArea): string {
  switch (subject) {
    case 'Chemistry':
      return 'border-t-2 border-t-[#416C65] dark:border-t-[#7BB5AB]';
    case 'Biology':
      return 'border-t-2 border-t-[#76566E] dark:border-t-[#C39CB9]';
    case 'Physics':
      return 'border-t-2 border-t-[#A16A38] dark:border-t-[#D6A06E]';
    case 'Environmental Science':
      return 'border-t-2 border-t-[#4F6349] dark:border-t-[#96B38C]';
  }
}
