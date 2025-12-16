import { Brain, ArrowRight, Check, TrendingUp } from 'lucide-react';
import { Button } from './Button';
import { BasicCard } from './BasicCard';

const Hero = () => {
    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                        <Brain />
                        AI-Powered Financial Intelligence
                    </div>
                </div>

            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                See Your Spending
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Before </span>
                It Happens
            </h1>
            <div className="text-xl text-slate-600 py-4 leading-relaxed">
                Foresight Finance uses machine learning to predict your future expenses, helping you make smarter financial decisions today.
            </div>
            <div className='flex flex-col sm:flex-row py-4 gap-4'>
                <Button variant='gradient' size="lg">
                    Start Free Trial <ArrowRight />
                </Button>
                <Button variant="secondary" size="lg">
                    Watch Demo
                </Button>
            </div>
            <div className="flex gap-8 py-8 text-sm text-slate-600">
                <span className="flex gap-2"><Check color="green"></Check>No credit card required</span>
                <span className="flex gap-2"><Check color="green"></Check> 14-day free trial</span>
            </div>
            <BasicCard>
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-6 text-white">
                    <div className="text-white p-8">
                        <p className="text-sm opacity-90 mb-1">Predicted Spending - Next Month</p>
                        <p className="text-4xl font-bold">$2845</p>
                        <p className="text-sm mt-2 flex items-center gap-1"><TrendingUp />12% less than this month</p>
                    </div>
                </div>
                <div className='flex gap-4 flex-col sm:flex-row py-4'>
                    <div className="flex-1 bg-slate-50 rounded-lg p-4">
                        <div className="text-xs">Groceries</div>
                        <div className="text-xl font-bold">$650</div>
                        <div className="text-xs text-green-600">95% confidence</div>
                    </div>
                    <div className="flex-1  bg-slate-50 rounded-lg p-4">
                        <div className="text-xs">Entertainment</div>
                        <div className="text-xl font-bold">$280</div>
                        <div className="text-xs text-green-600">88% confidence</div>
                    </div>

                </div>
            </BasicCard>
        </section>
    )
}

export {
    Hero
}