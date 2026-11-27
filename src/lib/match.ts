import { techs, type Project } from '../data/projects'

/** Verdadeiro se alguma tecnologia do projeto corresponde à chave (palavra inteira ou prefixo). */
export function matchesTech(p: Project, key: string): boolean {
  if (p.tags?.includes(key)) return true
  const list = techs(p).map((t) => t.toLowerCase())
  if (key.includes(' ')) return list.join(' | ').includes(key)
  return list.some((t) => t.split(/[^a-z0-9.+#]+/).some((tok) => (key === 'java' ? tok === 'java' : tok === key || tok.startsWith(key))))
}
