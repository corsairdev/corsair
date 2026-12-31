import {
	DepartmentPage,
	departmentMetadata,
} from '@/components/site/use-cases/department-page';

export const metadata = departmentMetadata('engineering');

export default function Page() {
	return <DepartmentPage slug="engineering" />;
}
