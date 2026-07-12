/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router';

import '#router/auth';
import '#router/roles';
import '#router/gardens';
import '#router/trees';
import '#router/plans';
import '#router/subscriptions';
import '#router/payments';
import '#router/ownership';
import '#router/certificates';
import '#router/welcome_kits';
import '#router/harvests';
import '#router/user_harvests';
import '#router/dashboard';

router.get('/', async () => {
  return { hello: 'world' };
});
