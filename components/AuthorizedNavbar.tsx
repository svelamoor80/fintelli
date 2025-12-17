import { Bell, Plus } from 'lucide-react';
import { Button} from './Button';

export const AuthorizedNavbar = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
            <nav className="flex items-center justify-between p-4 lg:px-6">
                <h1 className="text-2xl font-bold text-slate-900">
                    Dashboard
                </h1>
                <div className="flex gap-4 items-center">
                   <Bell />
                   <Button variant="gradient"><Plus />Add Transaction</Button>
                </div>
            </nav>
        </header>
    )
}