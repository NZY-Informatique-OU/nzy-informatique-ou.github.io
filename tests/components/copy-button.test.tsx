import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { LanguageProvider } from '../../src/i18n/language'
import { CopyButton } from '../../src/components/copy-button'

describe('CopyButton', () => {
    const writeText = jest.fn()

    beforeEach(() => {
        writeText.mockReset()
        writeText.mockResolvedValue(undefined)
        Object.defineProperty(navigator, 'clipboard', {
            value: { writeText },
            configurable: true,
        })
    })

    test('copies the provided value to the clipboard', async () => {
        render(
            <LanguageProvider initialLang="en">
                <CopyButton value="17613250" />
            </LanguageProvider>
        )

        fireEvent.click(screen.getByRole('button'))

        await waitFor(() => expect(writeText).toHaveBeenCalledWith('17613250'))
    })

    test('shows a localized copied state after copying', async () => {
        render(
            <LanguageProvider initialLang="fr">
                <CopyButton value="test" />
            </LanguageProvider>
        )

        const button = screen.getByRole('button')
        fireEvent.click(button)

        await waitFor(() =>
            expect(button.getAttribute('aria-label')).toContain('Copié')
        )
    })
})
