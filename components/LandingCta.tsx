import { Button } from "./Button";

export const LandingCta = () => {
    return (
            <div className="text-center">
                <div className="bg-gradient-to-br from-blue-600 text-white to-purple-600 pt-20 pb-20">
                    <div className="text-4xl font-bold mb-8">Ready to See Your Financial Future?</div>
                    <div className="text-lg"> Join thousands of users who have taken control of their finances with AI-powered insights.</div>
                    <div className="flex gap-4 justify-center mt-12">
                        <Button variant="secondary" size="lg" className="text-blue-600">Start Your Free Trial</Button>
                        <Button variant="ghost" className="border border-white text-white hover:bg-transparent" size="lg">Schedule a Demo</Button>
                    </div>
                    <div className="text-blue-100 text-sm mt-6">No credit card required • 14-day free trial • Cancel anytime</div>
                </div>
            </div>

       
    )
}