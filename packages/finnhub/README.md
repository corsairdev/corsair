# @corsair-dev/finnhub

Finnhub market data, company financials, filings, economic series and news (116 operations).

## Install

```bash
pnpm add @corsair-dev/finnhub
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `airlines.getPriceIndex` | `finnhub.api.airlines.getPriceIndex` | `read` | Airline Price Index. The Flight Ticket Price Index API provides comprehensive data on airline ticket prices, including the average daily ticket price and its percentage change (price index). Some datasets require a paid plan. |
| `banks.listBranches` | `finnhub.api.banks.listBranches` | `read` | Bank Branch List. Retrieve list of US bank branches information for a given symbol. Some datasets require a paid plan. |
| `bonds.getPrice` | `finnhub.api.bonds.getPrice` | `read` | Bond price data. Get bond's price data. Some datasets require a paid plan. |
| `bonds.getProfile` | `finnhub.api.bonds.getProfile` | `read` | Bond Profile. Get general information of a bond. Some datasets require a paid plan. |
| `bonds.getTick` | `finnhub.api.bonds.getTick` | `read` | Bond Tick Data. Get trade-level data for bonds. Some datasets require a paid plan. |
| `bonds.getYieldCurve` | `finnhub.api.bonds.getYieldCurve` | `read` | Bond Yield Curve. Get yield curve data for Treasury bonds. Some datasets require a paid plan. |
| `calendars.getEarnings` | `finnhub.api.calendars.getEarnings` | `read` | Earnings Calendar. Get historical and coming earnings release. |
| `calendars.getEconomic` | `finnhub.api.calendars.getEconomic` | `read` | Economic Calendar. Get recent and upcoming economic releases. Some datasets require a paid plan. |
| `calendars.getFdaMeetings` | `finnhub.api.calendars.getFdaMeetings` | `read` | FDA Committee Meeting Calendar. Request Finnhub data at /fda-advisory-committee-calendar. |
| `calendars.getIpo` | `finnhub.api.calendars.getIpo` | `read` | IPO Calendar. Get recent and upcoming IPO. |
| `copilot.chat` | `finnhub.api.copilot.chat` | `destructive` | AI Copilot. Chat with our AI copilot trained on the extensive Finnhub's global data. Some datasets require a paid plan. |
| `corporateActions.getIsinChange` | `finnhub.api.corporateActions.getIsinChange` | `read` | ISIN Change. Get a list of ISIN changes for EU-listed securities. Some datasets require a paid plan. |
| `corporateActions.getSymbolChange` | `finnhub.api.corporateActions.getSymbolChange` | `read` | Symbol Change. Get a list of symbol changes for US-listed, EU-listed, NSE and ASX securities. Some datasets require a paid plan. |
| `crypto.getCandle` | `finnhub.api.crypto.getCandle` | `read` | Crypto Candles. Get candlestick data for crypto symbols. Some datasets require a paid plan. |
| `crypto.getExchange` | `finnhub.api.crypto.getExchange` | `read` | Crypto Exchanges. List supported crypto exchanges |
| `crypto.getProfile` | `finnhub.api.crypto.getProfile` | `read` | Crypto Profile. Get crypto's profile. Some datasets require a paid plan. |
| `crypto.getSymbol` | `finnhub.api.crypto.getSymbol` | `read` | Crypto Symbol. List supported crypto symbols by exchange |
| `economics.getCode` | `finnhub.api.economics.getCode` | `read` | Economic Code. List codes of supported economic data. Some datasets require a paid plan. |
| `economics.getSeries` | `finnhub.api.economics.getSeries` | `read` | Economic Data. Get economic data. Some datasets require a paid plan. |
| `economics.listCountries` | `finnhub.api.economics.listCountries` | `read` | Country Metadata. List all countries and metadata. |
| `etfs.getAllocation` | `finnhub.api.etfs.getAllocation` | `read` | ETFs Equity Allocation. Get ETF equity allocation based on the characteristics of the holdings. Some datasets require a paid plan. |
| `etfs.getCountry` | `finnhub.api.etfs.getCountry` | `read` | ETFs Country Exposure. Get ETF country exposure data. Some datasets require a paid plan. |
| `etfs.getHoldings` | `finnhub.api.etfs.getHoldings` | `read` | ETFs Holdings. Get full ETF holdings/constituents. Some datasets require a paid plan. |
| `etfs.getProfile` | `finnhub.api.etfs.getProfile` | `read` | ETFs Profile. Get ETF profile information. Some datasets require a paid plan. |
| `etfs.getSector` | `finnhub.api.etfs.getSector` | `read` | ETFs Sector Exposure. Get ETF sector exposure data. Some datasets require a paid plan. |
| `forex.getCandle` | `finnhub.api.forex.getCandle` | `read` | Forex Candles. Get candlestick data for forex symbols. Some datasets require a paid plan. |
| `forex.getExchange` | `finnhub.api.forex.getExchange` | `read` | Forex Exchanges. List supported forex exchanges |
| `forex.getRates` | `finnhub.api.forex.getRates` | `read` | Forex rates. Get rates for all forex pairs. Some datasets require a paid plan. |
| `forex.getSymbol` | `finnhub.api.forex.getSymbol` | `read` | Forex Symbol. List supported forex symbols. |
| `globalFilings.download` | `finnhub.api.globalFilings.download` | `read` | Download Filings. Download filings using document ids. Some datasets require a paid plan. |
| `globalFilings.getFilter` | `finnhub.api.globalFilings.getFilter` | `read` | Search Filter. Get available values for each filter in search body. Some datasets require a paid plan. |
| `globalFilings.search` | `finnhub.api.globalFilings.search` | `read` | Global Filings Search. Search for best-matched filings across global companies' filings, transcripts and press releases. Some datasets require a paid plan. |
| `globalFilings.searchInFiling` | `finnhub.api.globalFilings.searchInFiling` | `read` | Search In Filing. Get a list of excerpts and highlight positions within a document using your query. Some datasets require a paid plan. |
| `health.getUs` | `finnhub.api.health.getUs` | `read` | COVID-19. Get real-time updates on the number of COVID-19 (Corona virus) cases in the US with a state-by-state breakdown. |
| `indices.getConstituents` | `finnhub.api.indices.getConstituents` | `read` | Indices Constituents. Get a list of index's constituents. Some datasets require a paid plan. |
| `institutional.getOwnership` | `finnhub.api.institutional.getOwnership` | `read` | Institutional Ownership. Get a list institutional investors' positions for a particular stock overtime. Some datasets require a paid plan. |
| `institutional.getPortfolio` | `finnhub.api.institutional.getPortfolio` | `read` | Institutional Portfolio. Get the holdings/portfolio data of institutional investors from 13-F filings. Some datasets require a paid plan. |
| `institutional.getProfile` | `finnhub.api.institutional.getProfile` | `read` | Institutional Profile. Get a list of well-known institutional investors. Some datasets require a paid plan. |
| `mutualFunds.getCountry` | `finnhub.api.mutualFunds.getCountry` | `read` | Mutual Funds Country Exposure. Get Mutual Funds country exposure data. Some datasets require a paid plan. |
| `mutualFunds.getEet` | `finnhub.api.mutualFunds.getEet` | `read` | Mutual Funds EET. Get EET data for EU funds. Some datasets require a paid plan. |
| `mutualFunds.getEetPai` | `finnhub.api.mutualFunds.getEetPai` | `read` | Mutual Funds EET PAI. Get EET PAI data for EU funds. Some datasets require a paid plan. |
| `mutualFunds.getHoldings` | `finnhub.api.mutualFunds.getHoldings` | `read` | Mutual Funds Holdings. Get full Mutual Funds holdings/constituents. Some datasets require a paid plan. |
| `mutualFunds.getProfile` | `finnhub.api.mutualFunds.getProfile` | `read` | Mutual Funds Profile. Get mutual funds profile information. Some datasets require a paid plan. |
| `mutualFunds.getSector` | `finnhub.api.mutualFunds.getSector` | `read` | Mutual Funds Sector Exposure. Get Mutual Funds sector exposure data. Some datasets require a paid plan. |
| `news.getSentiment` | `finnhub.api.news.getSentiment` | `read` | News Sentiment. Get company's news sentiment and statistics. Some datasets require a paid plan. |
| `news.listCompany` | `finnhub.api.news.listCompany` | `read` | Company News. List latest company news by symbol. |
| `news.listMarket` | `finnhub.api.news.listMarket` | `read` | Market News. Get latest market news. |
| `news.listPressReleases` | `finnhub.api.news.listPressReleases` | `read` | Major Press Releases. Get latest major press releases of a company. Some datasets require a paid plan. |
| `sectors.getMetrics` | `finnhub.api.sectors.getMetrics` | `read` | Sector Metrics. Get ratios for different sectors and regions/indices. Some datasets require a paid plan. |
| `stocks.getBasicDividends` | `finnhub.api.stocks.getBasicDividends` | `read` | Dividends 2 (Basic). Get global dividends data. Some datasets require a paid plan. |
| `stocks.getBbo` | `finnhub.api.stocks.getBbo` | `read` | Historical NBBO. Get historical best bid and offer for US stocks, LSE, TSX, Euronext and Deutsche Borse. Some datasets require a paid plan. |
| `stocks.getBidask` | `finnhub.api.stocks.getBidask` | `read` | Last Bid-Ask. Get last bid/ask data for US stocks. Some datasets require a paid plan. |
| `stocks.getCandle` | `finnhub.api.stocks.getCandle` | `read` | Stock Candles. Get candlestick data (OHLCV) for stocks. Some datasets require a paid plan. |
| `stocks.getCapexEstimate` | `finnhub.api.stocks.getCapexEstimate` | `read` | Capex Estimates. Get company's capital expenditure estimates. Some datasets require a paid plan. |
| `stocks.getCompanyProfile` | `finnhub.api.stocks.getCompanyProfile` | `read` | Company Profile. Get general information of a company. Some datasets require a paid plan. |
| `stocks.getCompanyProfileBasic` | `finnhub.api.stocks.getCompanyProfileBasic` | `read` | Company Profile 2. Get general information of a company. |
| `stocks.getCongressionalTrading` | `finnhub.api.stocks.getCongressionalTrading` | `read` | Congressional Trading. Get stock trades data disclosed by members of congress. Some datasets require a paid plan. |
| `stocks.getDividend` | `finnhub.api.stocks.getDividend` | `read` | Dividends. Get dividends data for common stocks going back 30 years. Some datasets require a paid plan. |
| `stocks.getDpsEstimate` | `finnhub.api.stocks.getDpsEstimate` | `read` | DPS Estimates. Get company's Dividend per Share estimates. Some datasets require a paid plan. |
| `stocks.getEarnings` | `finnhub.api.stocks.getEarnings` | `read` | Earnings Surprises. Get company historical quarterly earnings surprise going back to 2000. |
| `stocks.getEarningsCallLive` | `finnhub.api.stocks.getEarningsCallLive` | `read` | Earnings Call Audio Live. Stream live earnings calls with data provided in the calendar. Some datasets require a paid plan. |
| `stocks.getEarningsQualityScore` | `finnhub.api.stocks.getEarningsQualityScore` | `read` | Company Earnings Quality Score. This endpoint provides Earnings Quality Score for global companies. Some datasets require a paid plan. |
| `stocks.getEbitdaEstimate` | `finnhub.api.stocks.getEbitdaEstimate` | `read` | EBITDA Estimates. Get company's ebitda estimates. Some datasets require a paid plan. |
| `stocks.getEbitEstimate` | `finnhub.api.stocks.getEbitEstimate` | `read` | EBIT Estimates. Get company's ebit estimates. Some datasets require a paid plan. |
| `stocks.getEpsEstimate` | `finnhub.api.stocks.getEpsEstimate` | `read` | Earnings Estimates. Get company's EPS estimates. Some datasets require a paid plan. |
| `stocks.getEsg` | `finnhub.api.stocks.getEsg` | `read` | Company ESG Scores. This endpoint provides the latest ESG scores and important indicators for 7000+ global companies. Some datasets require a paid plan. |
| `stocks.getExecutive` | `finnhub.api.stocks.getExecutive` | `read` | Company Executive. Get a list of company's executives and members of the Board. Some datasets require a paid plan. |
| `stocks.getFcfEstimate` | `finnhub.api.stocks.getFcfEstimate` | `read` | FCF Estimates. Get company's free cash flow estimates. Some datasets require a paid plan. |
| `stocks.getFilings` | `finnhub.api.stocks.getFilings` | `read` | SEC Filings. List company's filing. |
| `stocks.getFilingsSentiment` | `finnhub.api.stocks.getFilingsSentiment` | `read` | SEC Sentiment Analysis. Get sentiment analysis of 10-K and 10-Q filings from SEC. Some datasets require a paid plan. |
| `stocks.getFinancials` | `finnhub.api.stocks.getFinancials` | `read` | Financial Statements. Get standardized balance sheet, income statement and cash flow for global companies going back 30+ years. Some datasets require a paid plan. |
| `stocks.getFinancialsReported` | `finnhub.api.stocks.getFinancialsReported` | `read` | Financials As Reported. Get financials as reported. |
| `stocks.getFundOwnership` | `finnhub.api.stocks.getFundOwnership` | `read` | Fund Ownership. Get a full list fund and institutional investors of a company in descending order of the number of shares held. Some datasets require a paid plan. |
| `stocks.getGrossIncomeEstimate` | `finnhub.api.stocks.getGrossIncomeEstimate` | `read` | Gross Income Estimates. Get company's gross income estimates. Some datasets require a paid plan. |
| `stocks.getHistoricalEmployeeCount` | `finnhub.api.stocks.getHistoricalEmployeeCount` | `read` | Historical Employee Count. Get historical employee count for global companies. Some datasets require a paid plan. |
| `stocks.getHistoricalEsg` | `finnhub.api.stocks.getHistoricalEsg` | `read` | Historical ESG Scores. This endpoint provides historical ESG scores and important indicators for 7000+ global companies. Some datasets require a paid plan. |
| `stocks.getHistoricalMarketCap` | `finnhub.api.stocks.getHistoricalMarketCap` | `read` | Historical Market Cap. Get historical market cap data for global companies. Some datasets require a paid plan. |
| `stocks.getHistoricalPriceTarget` | `finnhub.api.stocks.getHistoricalPriceTarget` | `read` | Historical Price Target. Get historical price target consensus. Some datasets require a paid plan. |
| `stocks.getInsiderSentiment` | `finnhub.api.stocks.getInsiderSentiment` | `read` | Insider Sentiment. Get insider sentiment data for US companies calculated using method discussed here . |
| `stocks.getInsiderTransactions` | `finnhub.api.stocks.getInsiderTransactions` | `read` | Insider Transactions. Company insider transactions data sourced from Form 3,4,5 , SEDI and relevant companies' filings. |
| `stocks.getInvestmentTheme` | `finnhub.api.stocks.getInvestmentTheme` | `read` | Investment Themes (Thematic Investing). Request Finnhub data at /stock/investment-theme. Some datasets require a paid plan. |
| `stocks.getLobbying` | `finnhub.api.stocks.getLobbying` | `read` | Senate Lobbying. Get a list of reported lobbying activities in the Senate and the House. |
| `stocks.getMarketHoliday` | `finnhub.api.stocks.getMarketHoliday` | `read` | Market Holiday. Get a list of holidays for global exchanges. |
| `stocks.getMarketStatus` | `finnhub.api.stocks.getMarketStatus` | `read` | Market Status. Get current market status for global exchanges (whether exchanges are open or close). |
| `stocks.getMetric` | `finnhub.api.stocks.getMetric` | `read` | Basic Financials. Get company basic financials such as margin, P/E ratio, 52-week high/low etc. |
| `stocks.getNetIncomeEstimate` | `finnhub.api.stocks.getNetIncomeEstimate` | `read` | Net Income Estimates. Get company's net income estimates. Some datasets require a paid plan. |
| `stocks.getNewsroom` | `finnhub.api.stocks.getNewsroom` | `read` | Newsroom. Get latest articles posted directly on the companies' newsroom and investor relations page. Some datasets require a paid plan. |
| `stocks.getOcfEstimate` | `finnhub.api.stocks.getOcfEstimate` | `read` | OCF Estimates. Get company's operating cash flow estimates. Some datasets require a paid plan. |
| `stocks.getOwnership` | `finnhub.api.stocks.getOwnership` | `read` | Ownership. Get a full list of shareholders of a company in descending order of the number of shares held. Some datasets require a paid plan. |
| `stocks.getPeers` | `finnhub.api.stocks.getPeers` | `read` | Peers. Get company peers. |
| `stocks.getPresentation` | `finnhub.api.stocks.getPresentation` | `read` | Company Presentation. Get presentations/slides data in PDF format that are usually used during earnings calls. Some datasets require a paid plan. |
| `stocks.getPretaxIncomeEstimate` | `finnhub.api.stocks.getPretaxIncomeEstimate` | `read` | Pretax Income Estimates. Get company's pretax income estimates. Some datasets require a paid plan. |
| `stocks.getPriceMetric` | `finnhub.api.stocks.getPriceMetric` | `read` | Price Metrics. Get company price performance statistics such as 52-week high/low, YTD return and much more. Some datasets require a paid plan. |
| `stocks.getPriceTarget` | `finnhub.api.stocks.getPriceTarget` | `read` | Price Target. Get latest price target consensus. Some datasets require a paid plan. |
| `stocks.getQuote` | `finnhub.api.stocks.getQuote` | `read` | Quote. Get real-time quote data for US stocks. |
| `stocks.getRecommendation` | `finnhub.api.stocks.getRecommendation` | `read` | Recommendation Trends. Get latest analyst recommendation trends for a company. |
| `stocks.getRevenueBreakdown` | `finnhub.api.stocks.getRevenueBreakdown` | `read` | Revenue Breakdown. Get revenue breakdown as-reporetd by product and geography. Some datasets require a paid plan. |
| `stocks.getRevenueBreakdownAndKpis` | `finnhub.api.stocks.getRevenueBreakdownAndKpis` | `read` | Revenue Breakdown & KPI. Get standardized revenue breakdown and KPIs data for 30,000+ global companies. Some datasets require a paid plan. |
| `stocks.getRevenueEstimate` | `finnhub.api.stocks.getRevenueEstimate` | `read` | Revenue Estimates. Get company's revenue estimates. Some datasets require a paid plan. |
| `stocks.getSimilarityIndex` | `finnhub.api.stocks.getSimilarityIndex` | `read` | Similarity Index. Calculate the textual difference between a company's 10-K / 10-Q reports and the same type of report in the previous year using Cosine Similarity. Some datasets require a paid plan. |
| `stocks.getSocialSentiment` | `finnhub.api.stocks.getSocialSentiment` | `read` | Social Sentiment. Get social sentiment for stocks on Reddit and Twitter. Some datasets require a paid plan. |
| `stocks.getSplit` | `finnhub.api.stocks.getSplit` | `read` | Splits. Get splits data for stocks. Some datasets require a paid plan. |
| `stocks.getSupplyChain` | `finnhub.api.stocks.getSupplyChain` | `read` | Supply Chain Relationships. This endpoint provides an overall map of public companies' key customers and suppliers. Some datasets require a paid plan. |
| `stocks.getSymbol` | `finnhub.api.stocks.getSymbol` | `read` | Stock Symbol. List supported stocks. |
| `stocks.getTick` | `finnhub.api.stocks.getTick` | `read` | Tick Data. Get historical tick data for global exchanges. Some datasets require a paid plan. |
| `stocks.getTranscript` | `finnhub.api.stocks.getTranscript` | `read` | Earnings Call Transcripts. Get earnings call transcripts, audio and participants' list. Some datasets require a paid plan. |
| `stocks.getUpgradeDowngrade` | `finnhub.api.stocks.getUpgradeDowngrade` | `read` | Stock Upgrade/Downgrade. Get latest stock upgrade and downgrade. Some datasets require a paid plan. |
| `stocks.getUsaSpending` | `finnhub.api.stocks.getUsaSpending` | `read` | USA Spending. Get a list of government's spending activities from USASpending dataset for public companies. |
| `stocks.getUsptoPatent` | `finnhub.api.stocks.getUsptoPatent` | `read` | USPTO Patents. List USPTO patents for companies. |
| `stocks.getVisaApplication` | `finnhub.api.stocks.getVisaApplication` | `read` | H1-B Visa Application. Get a list of H1-B and Permanent visa applications for companies from the DOL. |
| `stocks.listTranscripts` | `finnhub.api.stocks.listTranscripts` | `read` | Earnings Call Transcripts List. List earnings call transcripts' metadata. Some datasets require a paid plan. |
| `symbols.search` | `finnhub.api.symbols.search` | `read` | Symbol Lookup. Search for best-matching symbols based on your query. |
| `technicalAnalysis.getIndicator` | `finnhub.api.technicalAnalysis.getIndicator` | `read` | Technical Indicators. Return technical indicator with price data. Some datasets require a paid plan. |
| `technicalAnalysis.getPattern` | `finnhub.api.technicalAnalysis.getPattern` | `read` | Pattern Recognition. Run pattern recognition algorithm on a symbol. Some datasets require a paid plan. |
| `technicalAnalysis.getSupportResistance` | `finnhub.api.technicalAnalysis.getSupportResistance` | `read` | Support/Resistance. Get support and resistance levels for a symbol. Some datasets require a paid plan. |
| `technicalAnalysis.getTechnicalIndicator` | `finnhub.api.technicalAnalysis.getTechnicalIndicator` | `read` | Aggregate Indicators. Get aggregate signal of multiple technical indicators such as MACD, RSI, Moving Average v.v. Some datasets require a paid plan. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/finnhub

## License

Apache-2.0
