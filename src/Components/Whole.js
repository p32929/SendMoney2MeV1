import React, { useEffect, useMemo, useState } from 'react';
import { createMuiTheme, ThemeProvider, makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import CssBaseline from '@material-ui/core/CssBaseline';
import Container from '@material-ui/core/Container';
import Typography from '@material-ui/core/Typography';
import Avatar from '@material-ui/core/Avatar';
import Paper from '@material-ui/core/Paper';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardContent from '@material-ui/core/CardContent';
import CardActions from '@material-ui/core/CardActions';
import Divider from '@material-ui/core/Divider';
import Button from '@material-ui/core/Button';
import Link from '@material-ui/core/Link';
import CircularProgress from '@material-ui/core/CircularProgress';
import SvgHelper from './SvgHelper';
import { Constants } from './Constants';

// Payment details are loaded from here, unchanged from the old page.
const DATA_URL = "https://api.npoint.io/4d142c7ac93099c77456"
const RECEIVER = "Fayaz Bin Salam"

const useStyles = makeStyles((theme) => ({
    page: { paddingTop: theme.spacing(5), paddingBottom: theme.spacing(6) },
    header: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: theme.spacing(4) },
    bigAvatar: { width: 88, height: 88, marginBottom: theme.spacing(2), boxShadow: theme.shadows[3], border: `3px solid ${theme.palette.background.paper}` },
    name: { fontSize: 28, fontWeight: 700, lineHeight: 1.2 },
    tagline: { marginTop: theme.spacing(1), color: theme.palette.text.secondary, maxWidth: 420 },
    sectionLabel: { fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase', color: theme.palette.text.secondary, marginBottom: theme.spacing(1), fontSize: 12 },
    segment: { padding: 4, borderRadius: 14, marginBottom: theme.spacing(3) },
    tabs: { minHeight: 52 },
    indicator: { height: '100%', borderRadius: 10, backgroundColor: theme.palette.primary.main, zIndex: 0 },
    tab: {
        zIndex: 1, minHeight: 52, fontSize: 16, fontWeight: 600, textTransform: 'none', borderRadius: 10, opacity: 1,
        color: theme.palette.text.secondary,
        '&$selected': { color: theme.palette.primary.contrastText },
    },
    selected: {},
    card: { borderRadius: 16, marginBottom: theme.spacing(2) },
    logo: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#fff', color: '#333', fontWeight: 700, border: `1px solid ${theme.palette.divider}` },
    logoImg: { objectFit: 'contain', padding: 4 },
    cardTitle: { fontSize: 18, fontWeight: 600 },
    row: { display: 'flex', alignItems: 'center', padding: theme.spacing(1.25, 0), gap: theme.spacing(1.5) },
    rowText: { flex: 1, minWidth: 0 },
    rowLabel: { color: theme.palette.text.secondary, fontSize: 13 },
    rowValue: { fontSize: 17, fontWeight: 500, wordBreak: 'break-word', fontVariantNumeric: 'tabular-nums' },
    copyBtn: { minWidth: 96, height: 40, borderRadius: 10, textTransform: 'none', fontWeight: 600, flexShrink: 0 },
    actions: { padding: theme.spacing(0, 2, 2) },
    primaryLink: { height: 48, borderRadius: 12, textTransform: 'none', fontSize: 16, fontWeight: 600 },
    siteLink: { textTransform: 'none' },
    center: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: theme.spacing(4), gap: theme.spacing(2) },
    footer: { marginTop: theme.spacing(4), textAlign: 'center', color: theme.palette.text.secondary, fontSize: 13 },
    footerLink: { display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: theme.spacing(1) },
}))

const slug = (country) => (country || '').toLowerCase()

// "Account Number: 03434009594" -> { label: "Account Number", value: "03434009594" }
const splitDetail = (text) => {
    const i = text.indexOf(': ')
    return i === -1 ? { label: null, value: text } : { label: text.slice(0, i), value: text.slice(i + 2) }
}

const hostOf = (url) => {
    try { return new URL(url).hostname.replace(/^www\./, '') } catch (e) { return url }
}

const copyText = (text) => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
    return Promise.resolve()
}

const Icon = ({ path, size = 18 }) => <SvgHelper path={path} color="currentColor" size={size} />

const CopyButton = ({ label, value }) => {
    const classes = useStyles()
    const [copied, setCopied] = useState(false)
    useEffect(() => {
        if (!copied) return
        const t = setTimeout(() => setCopied(false), 1800)
        return () => clearTimeout(t)
    }, [copied])
    return (
        <Button
            variant={copied ? 'contained' : 'outlined'}
            color="primary"
            disableElevation
            className={classes.copyBtn}
            startIcon={<Icon path={copied ? Constants.check_icon : Constants.copy_icon} />}
            aria-label={copied ? `${label} copied` : `Copy ${label}`}
            onClick={() => copyText(value).then(() => setCopied(true))}
        >
            {copied ? 'Copied' : 'Copy'}
        </Button>
    )
}

const MethodCard = ({ method }) => {
    const classes = useStyles()
    const details = method.desc.map(splitDetail)
    const isLinkMethod = details.every((d) => d.label === null)
    return (
        <Card component="article" variant="outlined" className={classes.card}>
            <CardHeader
                avatar={
                    <Avatar variant="rounded" src={method.logo} alt="" className={classes.logo} classes={{ img: classes.logoImg }}>
                        {method.title.charAt(0)}
                    </Avatar>
                }
                title={<Typography component="h3" className={classes.cardTitle}>{method.title}</Typography>}
                subheader={isLinkMethod ? details[0].value : null}
            />
            {!isLinkMethod && (
                <CardContent style={{ paddingTop: 0, paddingBottom: 8 }}>
                    <Divider />
                    {details.map((d, i) => (
                        <React.Fragment key={i}>
                            <div className={classes.row} data-row>
                                <div className={classes.rowText}>
                                    {d.label && <Typography className={classes.rowLabel}>{d.label}</Typography>}
                                    <Typography className={classes.rowValue}>{d.value}</Typography>
                                </div>
                                <CopyButton label={d.label || method.title} value={d.value} />
                            </div>
                            {i < details.length - 1 && <Divider light />}
                        </React.Fragment>
                    ))}
                </CardContent>
            )}
            {method.link && (
                <CardActions className={classes.actions}>
                    {isLinkMethod ? (
                        <Button
                            fullWidth variant="contained" color="primary" disableElevation size="large"
                            className={classes.primaryLink}
                            href={method.link} target="_blank" rel="noopener noreferrer"
                            endIcon={<Icon path={Constants.open_icon} />}
                        >
                            Open {method.title}
                        </Button>
                    ) : (
                        <Button
                            size="small" color="primary" className={classes.siteLink}
                            href={method.link} target="_blank" rel="noopener noreferrer"
                            endIcon={<Icon path={Constants.open_icon} size={16} />}
                            aria-label={`Open ${method.title} website (${hostOf(method.link)})`}
                        >
                            {hostOf(method.link)}
                        </Button>
                    )}
                </CardActions>
            )}
        </Card>
    )
}

const readFrom = () => new URLSearchParams(window.location.search).get('from')

const Page = () => {
    const classes = useStyles()
    const [data, setData] = useState(null)
    const [failed, setFailed] = useState(false)
    const [from, setFrom] = useState(readFrom)

    const load = () => {
        setFailed(false)
        fetch(DATA_URL)
            .then((r) => r.json())
            .then((json) => setData(Array.isArray(json) ? json : []))
            .catch(() => setFailed(true))
    }
    useEffect(load, [])

    useEffect(() => {
        const onPop = () => setFrom(readFrom())
        window.addEventListener('popstate', onPop)
        return () => window.removeEventListener('popstate', onPop)
    }, [])

    // No choice in the URL yet: guess from the visitor's time zone.
    const guess = Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Dhaka' ? 'bangladesh' : 'worldwide'
    const selectedIndex = data ? Math.max(0, data.findIndex((c) => slug(c.country) === (from || guess))) : 0
    const selected = data && data[selectedIndex]

    const choose = (index) => {
        const value = slug(data[index].country)
        const url = new URL(window.location.href)
        url.searchParams.set('from', value)
        window.history.pushState(null, '', url)
        setFrom(value)
    }

    return (
        <Container component="main" maxWidth={false} style={{ maxWidth: 600 }} className={classes.page}>
            <header className={classes.header}>
                <Avatar src="https://github.com/p32929.png" alt={RECEIVER} className={classes.bigAvatar} />
                <Typography component="h1" className={classes.name}>{RECEIVER}</Typography>
                <Typography className={classes.tagline}>
                    Send money to me directly. Choose where you are sending from, then copy the details you need.
                </Typography>
            </header>

            {!data && !failed && (
                <div className={classes.center} role="status">
                    <CircularProgress aria-label="Loading payment details" />
                </div>
            )}

            {failed && (
                <Paper variant="outlined" className={classes.center} role="alert">
                    <Typography>Could not load the payment details.</Typography>
                    <Button variant="contained" color="primary" disableElevation onClick={load}>Try again</Button>
                </Paper>
            )}

            {data && data.length > 0 && (
                <>
                    <Typography component="h2" id="from-label" className={classes.sectionLabel}>Sending from</Typography>
                    <Paper variant="outlined" className={classes.segment}>
                        <Tabs
                            value={selectedIndex}
                            onChange={(e, i) => choose(i)}
                            variant="fullWidth"
                            aria-labelledby="from-label"
                            className={classes.tabs}
                            TabIndicatorProps={{ className: classes.indicator }}
                        >
                            {data.map((c, i) => (
                                <Tab
                                    key={c.country}
                                    label={c.country}
                                    id={`tab-${i}`}
                                    aria-controls="methods-panel"
                                    disableRipple
                                    classes={{ root: classes.tab, selected: classes.selected }}
                                />
                            ))}
                        </Tabs>
                    </Paper>

                    <section id="methods-panel" role="tabpanel" aria-labelledby={`tab-${selectedIndex}`}>
                        {selected.options.map((m, i) => <MethodCard key={`${selected.country}-${i}`} method={m} />)}
                    </section>
                </>
            )}

            <footer className={classes.footer}>
                <Typography variant="body2" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Icon path={Constants.lock_icon} size={16} /> Every payment goes straight to {RECEIVER}.
                </Typography>
                <br />
                <Link href="https://github.com/p32929/SendMoney2Me" target="_blank" rel="noopener noreferrer" color="inherit" className={classes.footerLink}>
                    <Icon path={Constants.github_icon} size={16} /><span style={{ marginLeft: 6 }}>Source on GitHub</span>
                </Link>
            </footer>
        </Container>
    )
}

const Whole = () => {
    const dark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true })
    const theme = useMemo(() => createMuiTheme({
        palette: {
            type: dark ? 'dark' : 'light',
            primary: { main: dark ? '#7ab8ff' : '#1259c3', contrastText: dark ? '#0b1a2e' : '#ffffff' },
            background: dark ? { default: '#0e1116', paper: '#171b22' } : { default: '#f4f6fa', paper: '#ffffff' },
        },
        shape: { borderRadius: 12 },
        typography: { fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
    }), [dark])

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Page />
        </ThemeProvider>
    )
}

export default Whole;
