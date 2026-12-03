import { setCompanies } from '@/redux/companySlice';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllCompanies = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    const refetch = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${COMPANY_API_END_POINT}/get`, {
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setCompanies(res.data.companies));
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { loading, refetch };
};

export default useGetAllCompanies;
