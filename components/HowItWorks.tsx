import { BasicCard } from "./BasicCard"
const HowItWorks = () => {
    return (
        <section className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4 text-slate-900">Financial Foresight in Three Steps</h2>
                    <p className="text-xl text-slate-600">Get started in minutes and start seeing predictions within your first week.</p>
                </div>
                <div className="grid gap-8">
                    <BasicCard>
                        <div className="flex w-10 h-10 rounded-full bg-blue-200 justify-center items-center text-blue-600 text-xl font-bold">1</div>
                        <h3 className="text-xl font-bold text-slate-900 mt-4">Connect Your Accounts</h3>
                        <div className="mt-2">Securely link your bank accounts and credit cards. We use read-only access to keep your data safe</div>
                    </BasicCard>
                    <BasicCard>
                        <div className="flex w-10 h-10 rounded-full bg-green-200 justify-center items-center text-green-600 text-xl font-bold">2</div>
                        <h3 className="text-xl font-bold text-slate-900 mt-4">AI Learns Your Patterns</h3>
                        <div className="mt-2">Our machine learning algorithms analyze your transaction history to understand your unique spending habits.</div>
                    </BasicCard>
                    <BasicCard>
                        <div className="flex w-10 h-10 rounded-full bg-purple-200 justify-center items-center text-purple-600 text-xl font-bold">3</div>
                        <h3 className="text-xl font-bold text-slate-900 mt-4">Get Smart Predictions</h3>
                        <div className="mt-2">Receive accurate forecats for your future spending, along with personalized recommendations to save more.</div>
                    </BasicCard>
                </div>
            </div>
        </section>
    )
}

export { HowItWorks }