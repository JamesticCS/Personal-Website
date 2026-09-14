// Updated: Sept. 16, 2026
// Don't list grades or averages here.

export type Degree = {
  institution: string
  degree: string
  dates: string
  notes: string[]
}

export const education: Degree[] = [
  {
    institution: 'University of Waterloo',
    degree: 'Bachelor of Mathematics, Mathematical Physics (Honours, Co-op)',
    dates: 'Sept. 2023 – Apr. 2028 (expected)',
    notes: ["President's Scholarship of Distinction"],
  },
]
