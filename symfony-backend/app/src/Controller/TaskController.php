<?php

namespace App\Controller;

use App\Entity\Task;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

#[Route('/api/tasks')]
class TaskController extends AbstractController
{


        #[Route('', name: 'list_tasks', methods: ['GET'])]
        public function list(EntityManagerInterface $em): JsonResponse
        {

            //obtiene usuario a partir del token
            $user = $this->getUser();

            if (!$user) {
                return $this->json(['error' => 'No autenticado'], 401);
            }

            //busca las tareas cuyo user_id coincide con el usuario
            $tasks = $em->getRepository(Task::class)->findBy(['user' => $user]);

            $data = array_map(fn($task) => [
                'id' => $task->getId(),
                'title' => $task->getTitle(),
                'completed' => $task->getCompleted(),
                'dueDateTime' => $task->getDueDateTime()?->format(DATE_ATOM),
                'createdAt' => $task->getCreatedAt()->format('c')
            ], $tasks);

            return $this->json($data);
        }


    #[Route('', name: 'create_task', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $params = json_decode($request->getContent(), true);
        $task = new Task();
        $task->setTitle($params['title'] ?? 'Untitled');
        $task->setCompleted($params['completed'] ?? false);
        //NUEVO 
           if (isset($params['dueDateTime'])) {
             $task->setDueDateTime(new \DateTimeImmutable($params['dueDateTime']));
                } 
        //FIN NUEVO
        $em->persist($task);
        $em->flush();
        return $this->json([
            'id' => $task->getId(),
            'title' => $task->getTitle(),
            'completed' => $task->getCompleted(),
             'dueDateTime' => $task->getDueDateTime()?->format(DATE_ATOM), // ISO string NUEVO
            'createdAt' => $task->getCreatedAt()->format('c')
        ]);
    }


        #[Route('/complete-all', name: 'complete_all_tasks', methods: ['PUT'])]
    public function completeAll(EntityManagerInterface $em): JsonResponse
    {
        $tasks = $em->getRepository(Task::class)->findAll();

        foreach ($tasks as $task) {
            $task->setCompleted(true);
        }

        $em->flush();

        $data = array_map(fn($task) => [
            'id' => $task->getId(),
            'title' => $task->getTitle(),
            'completed' => $task->getCompleted(),
            'dueDateTime' => $task->getDueDateTime()?->format(DATE_ATOM),//NUEVO 
            'createdAt' => $task->getCreatedAt()->format('c')
        ], $tasks);

        return $this->json($data);
    }

        #[Route('/ordered', name: 'list_tasks_ordered', methods: ['GET'])]
        public function listOrdered(Request $request, EntityManagerInterface $em): JsonResponse
        {
                $order = $request->query->get('order', 'ASC'); // por defecto ASC
                $tasks = $em->getRepository(Task::class)->findAllOrderedById($order);

                $data = array_map(fn($task) => [
                    'id' => $task->getId(),
                    'title' => $task->getTitle(),
                    'completed' => $task->getCompleted(),
                    'dueDateTime' => $task->getDueDateTime()?->format(DATE_ATOM), //NUEVO
                    'createdAt' => $task->getCreatedAt()->format('c')
                ], $tasks);

                return $this->json($data);
        }



    #[Route('/{id}', name: 'delete_task', methods: ['DELETE'])]
    public function delete($id, EntityManagerInterface $em): JsonResponse
    {
        $task = $em->getRepository(Task::class)->find($id);
        if (!$task) {
            return $this->json(['error' => 'Task not found'], 404);
        }
        $em->remove($task);
        $em->flush();
        return $this->json(['message' => 'Task deleted']);
    }



    #[Route('/{id}', name: 'update_task', methods: ['PUT'])]
    public function update($id, Request $request, EntityManagerInterface $em): JsonResponse
    {
        $task = $em->getRepository(Task::class)->find($id);
        if (!$task) {
            return $this->json(['error' => 'Task not found'], 404);
        }
        $params = json_decode($request->getContent(), true);
        if (isset($params['title'])) {
            $task->setTitle($params['title']);
        }
        if (isset($params['completed'])) {
            $task->setCompleted($params['completed']);
        }
            if (isset($params['dueDateTime'])) {
        $task->setDueDateTime(new \DateTimeImmutable($params['dueDateTime']));
        }

        $em->flush();
        return $this->json([
            'id' => $task->getId(),
            'title' => $task->getTitle(),
            'completed' => $task->getCompleted(),
            'dueDateTime' => $task->getDueDateTime()?->format(DATE_ATOM), //NUEVO
            'createdAt' => $task->getCreatedAt()->format('c')
        ]);
    }




}
