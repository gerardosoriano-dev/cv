import { execFileSync } from 'node:child_process'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
const forbidden =
  /(^|\/)(applications|exports|\.env[^/]*|PROFESSIONAL_PROFILE\.md|CONVERSACION_INTEGRA\.md)(\/|$)|\.(pdf|zip|pem|key)$/i
const sensitive =
  /@gmail\.com|\/Users\/[^/\s]+\/|-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----|github_pat_[a-zA-Z0-9_]{30,}|gh[pousr]_[a-zA-Z0-9]{36,}/i
const files = git('ls-files', '-z').split('\0').filter(Boolean)
for (const file of files) {
  if (forbidden.test(file) || sensitive.test(git('show', ':' + file))) {
    throw new Error('Revisa el archivo antes de publicar: ' + file)
  }
}
