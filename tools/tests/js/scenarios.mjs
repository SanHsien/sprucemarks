// Usage: node scenarios.mjs <name>  -> prints one JSON result line. No windows/processes are started.
import { load } from './harness.mjs'

const AUTO = { option_automatic_sorting: true, option_group_folders: true, option_bookmarks_bar: true,
    option_bookmarks_bar_sort: 'alpha', version: '2026.8.28.0' }
const bar = children => ({ id: '0', title: '', children: [{ id: '1', title: 'Bookmarks bar', children }] })

const scenarios = {
    // sorted order is the original-index permutation whose concatenated indexes equal the identity string
    async collision() {
        const S = [0, 12, 3, 4, 5, 6, 7, 8, 9, 10, 1, 11, 2]
        const title = []
        S.forEach((idx, pos) => { title[idx] = 't' + String(pos).padStart(2, '0') })
        const r = await load({ tree: bar(title.map((t, i) => ({ id: '1' + i, title: t, url: 'https://x/' + t }))), storage: AUTO })
        return { titles: r.store.titlesOf('1') }
    },
    // a bookmark is added and deleted before the sort runs; args: is sorting of sub folders on?
    async addThenDelete(on) {
        const url = t => ({ id: 'x' + t, title: t, url: 'https://x/' + t })
        const sub = { id: '10', title: 'Sub', children: ['c', 'a', 'b'].map(url) }
        const r = await load({ tree: bar([sub]), storage: { ...AUTO, option_bookmarks_bar_sub: on === 'on' } })
        if (on === 'on') r.store.nodes.get('10').children.reverse().forEach((c, i) => { c.index = i })
        await r.t.listener_bookmark_created('gone', { id: 'gone', parentId: '10', title: 'tmp', url: 'https://x/tmp' })
        return { titles: r.store.titlesOf('10'), queue: r.t.local.queue.parent_folders }
    },
    async folderGone() {
        const r = await load({ tree: bar([]), storage: AUTO })
        await r.t.listener_bookmark_created('gone', { id: 'gone', parentId: 'gone-folder', title: 'tmp', url: 'https://x/tmp' })
        return { queue: r.t.local.queue.parent_folders }
    },
    async importError() {
        const r = await load({ tree: bar([]), storage: AUTO })
        r.t.listener_bookmark_import_began()
        const real = r.store.getChildren
        r.store.getChildren = async () => { throw new Error('bookmarks are locked') }
        await r.t.listener_bookmark_import_ended().catch(() => {})
        r.store.getChildren = real
        return { active: r.t.local.status.import_active }
    }
}

const out = await scenarios[process.argv[2]](...process.argv.slice(3))
console.log(JSON.stringify(out))
process.exit(0)
