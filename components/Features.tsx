 import {BasicCard} from "./BasicCard"
 import {Brain, ChartColumn, Check, Shield} from "lucide-react"

 export const Features = () => {
    return (
        <section className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-4 text-slate-900">Powerded by Intelligence, Built for You</h2>
                    <p className="text-xl text-slate-600">Combine the power of machine learning with intuitive design to take control of your finances</p>
                </div>
                 <div className="grid gap-8 mt-8">
                    <BasicCard className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
                        <div className="w-10 aspect-square w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <Brain color='white'/>
                        </div>
                        <div className="py-8">
                            <h3 className="text-xl text-slate-900 font-bold mb-4">ML-Powered Predictions</h3>
                            <p className="text-slate-600 mb-4">
                                Advanced machine learning algoritms nalyze your spending patterns to predict future expenses with up to 90% accuracy.
                            </p>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Category-level forecasting</span>
                                </li>
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Confidence scores for each prediction</span>
                                </li>
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Learns from your behavior over time</span>
                                </li>
                            </ul>
                        </div>
                       
                    </BasicCard>
                    <BasicCard className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
                        <div className="w-10 aspect-square w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                            <ChartColumn color='white'/>
                        </div>
                        <div className="py-8">
                            <h3 className="text-xl text-slate-900 font-bold mb-4">Smart Analytics</h3>
                            <p className="text-slate-600 mb-4">
                                BEautiful visualizations and insights that help you understand your financial habits at a glance.
                            </p>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Interactive spending charts</span>
                                </li>
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Trend analysis and comparisons</span>
                                </li>
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Customizable dashboards</span>
                                </li>
                            </ul>
                        </div>
                       
                    </BasicCard>
                    <BasicCard className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-100">
                        <div className="w-10 aspect-square w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                            <Shield color='white'/>
                        </div>
                        <div className="py-8">
                            <h3 className="text-xl text-slate-900 font-bold mb-4">Bank-Level Security</h3>
                            <p className="text-slate-600 mb-4">
                                Your financial data is protected with enterprise-grade encryption and security protocols.
                            </p>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">256-bit AES encryption</span>
                                </li>
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">SOC 2 Type II compliant</span>
                                </li>
                                <li className="flex items-center gap-3 text-green-600">
                                    <Check color="green" size={16} /><span className="text-gray-700">Read-only bank connections</span>
        
                                </li>
                            </ul>
                        </div>
                    </BasicCard>
                 </div>
            </div>
        </section>
    )
 }

