import { expect } from 'chai'
import { truncate } from '../src/index'

describe('Truncate Module', () => {
  describe('truncate()', () => {
    it('normal use', () => {
      const res = truncate('lorem ipsum  semi    dollor hokya ', 13, '...')
      expect(res).to.deep.equal('lorem ipsum...')
    })
    it('using bad argument', () => {
      const res = truncate(12, 10, '...')
      expect(res).to.deep.equal(12)
    })
    it('must be no truncate', () => {
      const res = truncate('haha', 4, '...')
      expect(res).to.deep.equal('haha')
    })
    it('truncates long text with no spaces (issue #39)', () => {
      const sample =
        'asdasdasdasdasdasdasdassdasdsadasdasdasdasdasdasdasdaasdasdasdasdasdasdasdassdasdsadasdasdasdasdasdasdasdasdassdasdsadasdasdasdasdasdasdasdasdassdasdsadasdasdasdasdasdasdasdasdassdasdsadasdasdasdasdasdasdasdasdassdasdsadasd'
      expect(truncate(sample)).to.deep.equal('asdasdasda')
      expect(truncate(sample, 20, '...')).to.deep.equal('asdasdasdasdasdasdas...')
    })
    it('truncates README single-word example', () => {
      expect(truncate('stringManager', 8, '...')).to.deep.equal('stringMa...')
    })
    it('handles word boundary at exact limit', () => {
      expect(truncate('hello world', 5, '...')).to.deep.equal('hello...')
    })
    it('handles leading spaces before a long word', () => {
      expect(truncate('   asdasdasdasd', 10, '...')).to.deep.equal('asdasda...')
    })
    it('handles all-space prefix within limit', () => {
      expect(truncate('   hello world', 2, '...')).to.deep.equal('...')
    })
    it('handles limit of 0', () => {
      expect(truncate('hello', 0, '...')).to.deep.equal('...')
    })
  })
})
