(() => {
    const browser = globalThis.browser ?? globalThis.chrome

    browser.action.onClicked.addListener(handleAction)

    browser.contextMenus.onClicked.addListener((info, tab) => {
        if (info.menuItemId === "main") {
            handleAction(tab)
        }
    })

    browser.runtime.onInstalled.addListener(toggleContextMenu)
    browser.runtime.onStartup.addListener(toggleContextMenu)
    browser.storage.sync.onChanged.addListener(async (changes) => {
        if (changes.hasOwnProperty("contextMenu")) {
            await toggleContextMenu()
        }
    })

    async function handleAction(tab) {
        let settings = await loadSettings()
        let target = { tabId: tab.id }

        if (settings.includeArticle) {
            await loadDependencyIfNeeded(target, "Readability.js", "Readability")
            await loadDependencyIfNeeded(target, "turndown.js", "TurndownService")
        }

        await browser.scripting.executeScript({ target: target, files: ["content.js"] })
    }

    async function toggleContextMenu() {
        let settings = await loadSettings()

        await browser.contextMenus.removeAll()
        if (settings.contextMenu) {
            browser.contextMenus.create({
                id: "main",
                title: "mailto:me",
                contexts: ["page", "selection", "link"]
            })
        }
    }

    async function loadSettings() {
        let result = await browser.storage.sync.get(["contextMenu", "includeArticle"])
        return {
            contextMenu: result.hasOwnProperty("contextMenu") ? result.contextMenu : true,
            includeArticle: result.hasOwnProperty("includeArticle") ? result.includeArticle : true
        }
    }

    async function loadDependencyIfNeeded(target, file, identifier) {
        if (await identifierExists(target, identifier)) {
            console.log(`Not loading ${file} because ${identifier} already exists`)
            return false
        }
        await browser.scripting.executeScript({ target: target, files: [file] })
        if (await identifierExists(target, identifier)) {
            console.log(`Loaded ${file}`)
            return true
        }
        throw `Failed to load ${file}`
    }

    async function identifierExists(target, identifier) {
        let results = await browser.scripting.executeScript({
            target: target,
            func: (identifier) => typeof globalThis[identifier] !== "undefined" && globalThis[identifier] !== null,
            args: [identifier]
        })
        return results[0].result
    }
})()
