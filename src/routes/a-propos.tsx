import { createFileRoute } from '@tanstack/react-router'
import { Card } from 'primereact/card'
import { Divider } from 'primereact/divider'
import { Fieldset } from 'primereact/fieldset'
import { CopyButton } from '@/components/copy-button'
import { useLanguage } from '@/i18n/language-context'
import logoConsulting from '../../assets/images/logo-it-consulting.png'

export const Route = createFileRoute('/a-propos')({
  component: AboutPage,
})

const COMPANY_NAME = 'NZY Informatique OÜ'
const REG_NUMBER = '17613250'
const VAT_NUMBER = 'EE103045412'
const PHONE_NUMBER = '+372 507 3089'
const EMAIL_ADDRESS = 'contact@nzy.info'
const ADDRESS_STREET = 'Kaupmehe tn 7-46'
const ADDRESS_DISTRICT = 'Kesklinna linnaosa'
const ADDRESS_POSTCODE = '10114'

function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="page-about">
      <section className="section page-title">
        <h1>{t.about.title}</h1>
        <p className="page-lead">{t.about.lead}</p>
      </section>

      <section className="section about-grid">
        <Card className="about-card">
          <h2>{t.about.whoTitle}</h2>
          <p>
            <strong>{COMPANY_NAME}</strong>
            {t.about.whoP1}
          </p>
          <p>{t.about.whoP2}</p>
        </Card>

        <Fieldset legend={t.about.legalTitle} className="about-legal">
          <dl className="legal-list">
            <dt>{t.about.legalName}</dt>
            <dd>
              {COMPANY_NAME}
              <CopyButton value={COMPANY_NAME} />
            </dd>
            <Divider />
            <dt>{t.about.legalForm}</dt>
            <dd>{t.about.legalFormValue}</dd>
            <Divider />
            <dt>{t.about.legalReg}</dt>
            <dd>
              {REG_NUMBER}
              <CopyButton value={REG_NUMBER} />
            </dd>
            <Divider />
            <dt>{t.about.legalVat}</dt>
            <dd>
              {VAT_NUMBER}
              <CopyButton value={VAT_NUMBER} />
            </dd>
            <Divider />
            <dt>{t.about.legalAddress}</dt>
            <dd>
              {ADDRESS_STREET}
              <CopyButton value={ADDRESS_STREET} />
              <br />
              {ADDRESS_DISTRICT}
              <CopyButton value={ADDRESS_DISTRICT} />
              <br />
              {ADDRESS_POSTCODE}
              <CopyButton value={ADDRESS_POSTCODE} />
              <br />
              {t.about.legalAddressCity}
              <CopyButton value={t.about.legalAddressCity} />
              <br />
              {t.about.legalAddressCountry}
              <CopyButton value={t.about.legalAddressCountry} />
            </dd>
            <Divider />
            <dt>{t.about.legalArea}</dt>
            <dd>{t.about.legalAreaValue}</dd>
            <Divider />
            <dt>{t.about.legalContact}</dt>
            <dd>
              <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
              <CopyButton value={EMAIL_ADDRESS} />
              <br />
              <a href="tel:+3725073089">{PHONE_NUMBER}</a>
              <CopyButton value={PHONE_NUMBER} />
            </dd>
          </dl>
        </Fieldset>
      </section>

      <section className="section">
        <Card className="consulting-card">
          <div className="consulting-layout">
            <img
              src={logoConsulting}
              alt="NZY IT Consulting"
              className="consulting-logo"
            />
            <div>
              <h2>{t.about.consultingTitle}</h2>
              <p>
                {t.about.consultingA}
                <strong>NZY IT Consulting</strong>
                {t.about.consultingB}
              </p>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
