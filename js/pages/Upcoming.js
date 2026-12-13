import template from './upcoming-template.js';
import { fetchList } from '../content.js';
import { score } from '../score.js';

export default {
    template,
    data: () => ({
        list: [],
        loading: true,
        errors: [],
        search: '',
    }),
    computed: {
        upcoming() {
            return this.list.filter(level => level.status === 'open' && level.verification_status === 'pending');
        },
        assigned() {
            return this.list.filter(level => level.status === 'open' && level.verification_status === 'pending' && level.assigned_to);
        }
    },
    async mounted() {
        this.list = await fetchList();
        this.errors = this.list
            .filter(item => item[1])
            .map(item => `Failed to load level. (${item[1]}.json)`);
        this.loading = false;
    },
    methods: {
        score,
    },
};