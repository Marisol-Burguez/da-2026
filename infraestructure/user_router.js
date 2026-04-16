export function configureUserRouter(router) {
  console.log("Configuring user router...");
  router.get('/users', (req, res) => {
    res.json({ message: 'Lista de usuarios' });
  });           
}